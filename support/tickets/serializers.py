from rest_framework import serializers
from .models import Ticket, Comment
from django.contrib.auth.models import User


class TicketSerializer(serializers.ModelSerializer):
    assigned_agent_name = serializers.CharField(
        source='assigned_agent.username',
        read_only=True
    )

    class Meta:
        model = Ticket
        fields = '__all__'


class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['username', 'password']

    def create(self, data):
        user = User.objects.create_user(
            username=data['username'],
            password=data['password']
        )
        return user


class CommentSerializer(serializers.ModelSerializer):
    username = serializers.CharField(
        source='user.username',
        read_only=True
    )

    class Meta:
        model = Comment
        fields = '__all__'