from django.contrib import admin
from .models import Reminder


@admin.register(Reminder)
class ReminderAdmin(admin.ModelAdmin):
    list_display = ['id', 'email', 'message', 'send_at', 'status', 'created_at']
    list_filter = ['status', 'created_at']
    search_fields = ['email', 'message']
