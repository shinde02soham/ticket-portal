from django.urls import path
from .views import ticket_list, register, update_ticket, delete_ticket
from .views import assign_ticket
from .views import agent_list
from .views import comment_list

urlpatterns = [
    path('tickets/', ticket_list),
    path('tickets/<int:id>/', update_ticket),
    path('tickets/delete/<int:id>/', delete_ticket),
    path('register/', register),
    path('tickets/assign/<int:id>/', assign_ticket),
    path('agents/', agent_list),
    path('tickets/<int:id>/comments/', comment_list),
]