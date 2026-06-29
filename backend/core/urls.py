from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import DashboardView, FocusSessionViewSet, SubjectViewSet, TaskViewSet

router = DefaultRouter()
router.register("subjects", SubjectViewSet)
router.register("tasks", TaskViewSet)
router.register("sessions", FocusSessionViewSet)

urlpatterns = [path("", include(router.urls)), path("dashboard/", DashboardView.as_view())]

