#include <Wire.h>
// Classic ESP32; 3.3 V compatible bus and pull-ups.
void setup(){Serial.begin(115200);Wire.begin(21,22);}
void loop(){for(int a=8;a<120;a++){Wire.beginTransmission(a);if(Wire.endTransmission()==0){Serial.print("Found 0x");Serial.println(a,HEX);}}delay(5000);}
