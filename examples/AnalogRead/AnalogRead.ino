// Classic ESP32: GPIO34 input only. Use a common ground and a 0–0.9 V test signal; never exceed the pin voltage rating. ADC range depends on attenuation.
void setup(){Serial.begin(115200);analogSetPinAttenuation(34,ADC_0db);}
void loop(){Serial.println(analogRead(34));delay(100);}
