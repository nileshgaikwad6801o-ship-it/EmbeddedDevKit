// Classic ESP32: external LED with 330 ohm resistor from GPIO23 to GND.
void setup(){pinMode(23,OUTPUT);}
void loop(){digitalWrite(23,HIGH);delay(500);digitalWrite(23,LOW);delay(500);}
