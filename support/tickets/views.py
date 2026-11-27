
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Ticket, Comment
from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404
from .serializers import TicketSerializer, RegisterSerializer, CommentSerializer


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def ticket_list(request):

    if request.method == 'GET':

        if request.user.is_staff:
            data = Ticket.objects.all()
        else:
            data = Ticket.objects.filter(user=request.user)

        serializer = TicketSerializer(data, many=True)
        return Response(serializer.data)

    serializer = TicketSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(user=request.user)
        return Response(serializer.data)

    return Response(serializer.errors)


@api_view(['POST'])
def register(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response({"message": "User created successfully"})

    return Response(serializer.errors)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_ticket(request, id):

    ticket = get_object_or_404(Ticket, id=id)

    if not request.user.is_staff and ticket.user != request.user:
        return Response({"error": "Permission denied"}, status=403)

    serializer = TicketSerializer(ticket, data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(serializer.errors)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_ticket(request, id):

    ticket = get_object_or_404(Ticket, id=id)

    if not request.user.is_staff and ticket.user != request.user:
        return Response({"error": "Permission denied"}, status=403)

    ticket.delete()

    return Response({"message": "Ticket Deleted Successfully"})


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def assign_ticket(request, id):

    if not request.user.is_staff:
        return Response({"error": "Permission denied"}, status=403)

    ticket = get_object_or_404(Ticket, id=id)

    agent_id = request.data.get('assigned_agent')

    ticket.assigned_agent_id = agent_id
    ticket.save()

    serializer = TicketSerializer(ticket)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def agent_list(request):

    agents = User.objects.filter(is_staff=True)

    data = []

    for agent in agents:
        data.append({
            'id': agent.id,
            'username': agent.username
        })

    return Response(data)


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def comment_list(request, id):

    ticket = get_object_or_404(Ticket, id=id)

    if not request.user.is_staff and ticket.user != request.user:
        return Response({"error": "Permission denied"}, status=403)

    if request.method == 'GET':
        comments = Comment.objects.filter(ticket=ticket)

        if not request.user.is_staff:
            comments = comments.filter(is_internal=False)

        serializer = CommentSerializer(comments, many=True)
        return Response(serializer.data)

    serializer = CommentSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(
            ticket=ticket,
            user=request.user,
            is_internal=request.user.is_staff and request.data.get('is_internal', False)
        )
        return Response(serializer.data)

    return Response(serializer.errors)
