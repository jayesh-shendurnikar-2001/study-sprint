from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):
    initial = True
    dependencies = [migrations.swappable_dependency(settings.AUTH_USER_MODEL)]
    operations = [
        migrations.CreateModel(name="Subject", fields=[
            ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
            ("name", models.CharField(max_length=100)),
            ("color", models.CharField(default="#6C63FF", max_length=7)),
            ("created_at", models.DateTimeField(auto_now_add=True)),
            ("user", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="subjects", to=settings.AUTH_USER_MODEL)),
        ], options={"ordering": ["name"]}),
        migrations.CreateModel(name="Task", fields=[
            ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
            ("title", models.CharField(max_length=180)),
            ("description", models.TextField(blank=True)),
            ("priority", models.CharField(choices=[("low", "Low"), ("medium", "Medium"), ("high", "High")], default="medium", max_length=10)),
            ("due_date", models.DateField(blank=True, null=True)),
            ("completed", models.BooleanField(default=False)),
            ("created_at", models.DateTimeField(auto_now_add=True)),
            ("updated_at", models.DateTimeField(auto_now=True)),
            ("subject", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="tasks", to="core.subject")),
            ("user", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="tasks", to=settings.AUTH_USER_MODEL)),
        ], options={"ordering": ["completed", "due_date", "-created_at"]}),
        migrations.CreateModel(name="FocusSession", fields=[
            ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
            ("duration", models.PositiveIntegerField(help_text="Duration in minutes")),
            ("completed_at", models.DateTimeField(auto_now_add=True)),
            ("task", models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, related_name="sessions", to="core.task")),
            ("user", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="focus_sessions", to=settings.AUTH_USER_MODEL)),
        ], options={"ordering": ["-completed_at"]}),
        migrations.AddConstraint(model_name="subject", constraint=models.UniqueConstraint(fields=("user", "name"), name="unique_user_subject")),
    ]
