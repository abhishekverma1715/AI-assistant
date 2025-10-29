from django.urls import path
from . import views

app_name = 'chatapp'

urlpatterns = [
    path('', views.chat_view, name='chat'),
    path('api/generate/', views.generate_response, name='generate_response'),
]
