from rest_framework import viewsets, permissions
from rest_framework.generics import CreateAPIView
from django.contrib.auth.models import User
from rest_framework.serializers import ModelSerializer
from .models import Task
from .serializers import TaskSerializer

# -------------------------
# Registration (user signup)
# -------------------------
class RegisterSerializer(ModelSerializer):
    class Meta:
        model = User
        fields = ("username", "password")
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        # Creates a user with hashed password
        user = User.objects.create_user(**validated_data)
        return user

class RegisterView(CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer

# -------------------------
# Task CRUD API
# -------------------------
class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated]

    # Only show tasks belonging to the logged-in user
    def get_queryset(self):
        return Task.objects.filter(user=self.request.user)

    # Automatically set the user when creating a task
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
