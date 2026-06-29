from django.contrib import admin
from .models import FocusSession, Subject, Task

admin.site.register([Subject, Task, FocusSession])

