from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import FocusSession, Subject, Task

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ("id", "username", "email", "password")

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class SubjectSerializer(serializers.ModelSerializer):
    task_count = serializers.IntegerField(read_only=True, default=0)

    class Meta:
        model = Subject
        fields = ("id", "name", "color", "task_count", "created_at")


class TaskSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(source="subject.name", read_only=True)
    subject_color = serializers.CharField(source="subject.color", read_only=True)

    class Meta:
        model = Task
        fields = ("id", "subject", "subject_name", "subject_color", "title", "description",
                  "priority", "due_date", "completed", "created_at", "updated_at")

    def validate_subject(self, value):
        if value.user != self.context["request"].user:
            raise serializers.ValidationError("Invalid subject.")
        return value


class FocusSessionSerializer(serializers.ModelSerializer):
    task_title = serializers.CharField(source="task.title", read_only=True, default=None)
    subject_name = serializers.CharField(source="task.subject.name", read_only=True, default=None)

    class Meta:
        model = FocusSession
        fields = ("id", "task", "task_title", "subject_name", "duration", "completed_at")
        read_only_fields = ("completed_at",)

    def validate_task(self, value):
        if value and value.user != self.context["request"].user:
            raise serializers.ValidationError("Invalid task.")
        return value

