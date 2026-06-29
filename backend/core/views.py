from datetime import timedelta
from django.contrib.auth import get_user_model
from django.db.models import Count, Sum
from django.db.models.functions import TruncDate
from django.utils import timezone
from rest_framework import generics, permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import FocusSession, Subject, Task
from .serializers import FocusSessionSerializer, RegisterSerializer, SubjectSerializer, TaskSerializer


class RegisterView(generics.CreateAPIView):
    queryset = get_user_model().objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]


class OwnedModelViewSet(viewsets.ModelViewSet):
    def get_queryset(self):
        return self.queryset.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class SubjectViewSet(OwnedModelViewSet):
    queryset = Subject.objects.annotate(task_count=Count("tasks"))
    serializer_class = SubjectSerializer


class TaskViewSet(OwnedModelViewSet):
    queryset = Task.objects.select_related("subject")
    serializer_class = TaskSerializer

    def get_queryset(self):
        qs = super().get_queryset()
        params = self.request.query_params
        if params.get("subject"):
            qs = qs.filter(subject_id=params["subject"])
        if params.get("priority"):
            qs = qs.filter(priority=params["priority"])
        if params.get("completed") in ("true", "false"):
            qs = qs.filter(completed=params["completed"] == "true")
        if params.get("due_date"):
            qs = qs.filter(due_date=params["due_date"])
        return qs

    @action(detail=True, methods=["patch"])
    def toggle(self, request, pk=None):
        task = self.get_object()
        task.completed = not task.completed
        task.save(update_fields=["completed", "updated_at"])
        return Response(self.get_serializer(task).data)


class FocusSessionViewSet(OwnedModelViewSet):
    queryset = FocusSession.objects.select_related("task", "task__subject")
    serializer_class = FocusSessionSerializer
    http_method_names = ["get", "post", "delete", "head", "options"]


class DashboardView(generics.GenericAPIView):
    def get(self, request):
        today = timezone.localdate()
        start = today - timedelta(days=6)
        sessions = FocusSession.objects.filter(user=request.user)
        daily_rows = (sessions.filter(completed_at__date__gte=start)
                      .annotate(day=TruncDate("completed_at"))
                      .values("day").annotate(minutes=Sum("duration")).order_by("day"))
        lookup = {row["day"]: row["minutes"] for row in daily_rows}
        daily = [{"date": (start + timedelta(days=i)).isoformat(),
                  "day": (start + timedelta(days=i)).strftime("%a"),
                  "minutes": lookup.get(start + timedelta(days=i), 0)} for i in range(7)]
        return Response({
            "total_focus_minutes": sessions.aggregate(total=Sum("duration"))["total"] or 0,
            "today_focus_minutes": sessions.filter(completed_at__date=today).aggregate(total=Sum("duration"))["total"] or 0,
            "completed_tasks": Task.objects.filter(user=request.user, completed=True).count(),
            "pending_tasks": Task.objects.filter(user=request.user, completed=False).count(),
            "daily": daily,
            "recent_sessions": FocusSessionSerializer(sessions[:5], many=True).data,
        })

