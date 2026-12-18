from rest_framework import serializers
class ChatRequestSerializer(serializers.Serializer):
 message=serializers.CharField(required=False,allow_blank=True,max_length=20000)
 language=serializers.CharField(required=False,default='auto',max_length=20)
 mode=serializers.ChoiceField(choices=['fast','balanced','detailed'],default='balanced')
