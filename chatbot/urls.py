from django.urls import path
from . import views

# urlpatterns = [
#     path('', views.chatbot, name='chatbot')
# ]

urlpatterns = [
    path('', views.index, name='index'),
    path('bot/',views.chatbot,name='chatbot'),
    path('get_response/', views.get_response, name='get_response'),
]
