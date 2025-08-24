from django.shortcuts import render
from tasks.models import Task

def admin_dashboard(request):
    tasks = Task.objects.all()
    completed = Task.objects.filter(completed=True).count()
    pending = Task.objects.filter(completed=False).count()

    context = {
        'total_tasks': tasks.count(),
        'completed_tasks': completed,
        'pending_tasks': pending,
        'tasks': tasks
    }
    return render(request, 'dashboard.html', context)
