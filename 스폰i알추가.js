


//아이템 추가
ModPE.setItem(499, "spawn_egg", 99, "Spawn Luffy", 64);

ModPE.setItem(498, "spawn_egg", 98, "Spawn Doflamingo", 64);

ModPE.setItem(497, "spawn_egg", 97, "Spawn Mihawk", 64);

//크리 인벤토리에 아이템 추가
Player.addItemCreativeInv(499, 64, 0);
Player.addItemCreativeInv(498, 64, 0);
Player.addItemCreativeInv(497, 64, 0);



function useItem(x,y,z,i,b)
{
if(i==499)
{
Luffy=Level.spawnMob(x,y+1,z,20,"images/Luffy.png")
Entity.setRenderType(Luffy, steve.renderType);
}
if(i==498)
{
Doflamingo=Level.spawnMob(x,y+1,z,45,"images/Doflamingo.png")
Entity.setRenderType(Doflamingo, better.renderType);
}
if(i==497)
{
Mihawk=Level.spawnMob(x,y+1,z,14,"images/Mihawk.png")
Entity.setRenderType(Mihawk,
rest.renderType);
}
if(i==280)
{
px=Math.floor(getPlayerX());
py=Math.floor(getPlayerY());
pz=Math.floor(getPlayerZ());
pe=Math.floor(getPlayerEnt());
yaw=Math.floor(getYaw());
pitch=Math.floor(getPitch());
sin=-Math.sin(yaw/180*Math.PI);
cos=Math.cos(yaw/180*Math.PI);
tan=-Math.sin(pitch/180*Math.PI);
pcos=Math.cos(pitch/180*Math.PI);
SxS = Level.spawnMob(x,y+2,z,15,"images/Luffy.png");
Entity.setRenderType(SxS, 다크RenderType.renderType);
Entity.setHealth(SxS, 1);
Entity.setVelX(SxS, 3*sin);
Entity.setVelY(SxS, 3*tan);
Entity.setVelZ(SxS, 3*cos);
}
}






function 루피Render(renderer)
{
var Model= renderer.getModel(); 

var head = Model.getPart("head"); 
var headq = Model.getPart("head"); 
var body = Model.getPart("body"); 
var rightArm = Model.getPart("rightArm"); 
var leftArm = Model.getPart("leftArm");
var rightLeg = Model.getPart("rightLeg");
var leftLeg = Model.getPart("leftLeg");

head.clear();
headq.clear();
body.clear();
rightArm.clear();
leftArm.clear();
rightLeg.clear();
leftLeg.clear();


head.setTextureSize(128,128)
headq.setTextureSize(243,243)
body.setTextureSize(128,128)
rightArm.setTextureSize(128,128)
leftArm.setTextureSize(128,128)
rightLeg.setTextureSize(128,128)
leftLeg.setTextureSize(128,128)




head.setTextureOffset(0,0);
head.addBox( -4,-8,-4,8,8,8 );



headq.setTextureOffset(0,0);
headq.addBox( -7.5,-6,-7.5,15,1.2,15 );





head.setTextureOffset(32,0,true);
head.addBox(-4.2,-8.2,-4.2,8,8,8,0.4);

body.setTextureOffset(16,16);
body.addBox( -4,0,-2,8,12,4 );

rightLeg.setTextureOffset(0,16);
rightLeg.addBox( -2,0,-2,4,12,4 );

leftLeg.setTextureOffset(0,16);
leftLeg.addBox( -2,0,-2,4,12,4 );
 
rightArm.setTextureOffset(40,16);
rightArm.addBox( -3,-2,-2,4,12,4 );

leftArm.setTextureOffset(40,16);
leftArm.addBox( -1,-2,-2,4,12,4 );
}




var steve = Renderer.createHumanoidRenderer();

루피Render(steve);









function 도플라밍고Render(renderer)
{
var Model= renderer.getModel(); 

var head = Model.getPart("head"); 
var body = Model.getPart("body"); 
var rightArm = Model.getPart("rightArm"); 
var leftArm = Model.getPart("leftArm");
var rightLeg = Model.getPart("rightLeg");
var leftLeg = Model.getPart("leftLeg");

head.clear();
body.clear();
rightArm.clear();
leftArm.clear();
rightLeg.clear();
leftLeg.clear();

head.setTextureOffset(0,0);
head.addBox( -4,-8,-4,8,8,8 );

head.setTextureOffset(32,0,true);
head.addBox(-4.2,-8.2,-4.2,8,8,8,0.4);

body.setTextureOffset(16,16);
body.addBox( -4,0,-2,8,12,4 );

rightLeg.setTextureOffset(0,16);
rightLeg.addBox( -2,0,-2,4,12,4 );

leftLeg.setTextureOffset(0,16);
leftLeg.addBox( -2,0,-2,4,12,4 );
 
rightArm.setTextureOffset(40,16);
rightArm.addBox( -3,-2,-2,4,12,4 );

leftArm.setTextureOffset(40,16);
leftArm.addBox( -1,-2,-2,4,12,4 );
}




var better = Renderer.createHumanoidRenderer();

도플라밍고Render(better);






function 미호크Render(renderer)
{
var Model= renderer.getModel(); 

var head = Model.getPart("head"); 
var body = Model.getPart("body"); 
var rightArm = Model.getPart("rightArm"); 
var leftArm = Model.getPart("leftArm");
var rightLeg = Model.getPart("rightLeg");
var leftLeg = Model.getPart("leftLeg");
var trightArm = Model.getPart("rightArm");
var ttrightArm = Model.getPart("rightArm");
var grightArm = Model.getPart("rightArm");
var krightArm = Model.getPart("rightArm");
var kkrightArm = Model.getPart("rightArm");

head.clear();
body.clear();
rightArm.clear();
leftArm.clear();
trightArm.clear();
ttrightArm.clear();
grightArm.clear();
krightArm.clear();
kkrightArm.clear();
rightLeg.clear();
leftLeg.clear();


head.setTextureSize(128, 128);
body.setTextureSize(128, 128);
rightLeg.setTextureSize(128, 128);
leftLeg.setTextureSize(128, 128);
rightArm.setTextureSize(128, 128);
leftArm.setTextureSize(128, 128);
trightArm.setTextureSize(128, 128);
ttrightArm.setTextureSize(128, 128);
grightArm.setTextureSize(128, 128);
krightArm.setTextureSize(500, 500);
kkrightArm.setTextureSize(128, 128);


head.setTextureOffset(0,0);
head.addBox( -4,-8,-4,8,8,8 );

head.setTextureOffset(32,0,true);
head.addBox(-4.2,-8.2,-4.2,8,8,8,0.4);

body.setTextureOffset(16,16);
body.addBox( -4,0,-2,8,12,4 );

rightLeg.setTextureOffset(0,16);
rightLeg.addBox( -2,0,-2,4,12,4 );

leftLeg.setTextureOffset(0,16);
leftLeg.addBox( -2,0,-2,4,12,4 );
 
rightArm.setTextureOffset(40,16);
rightArm.addBox( -3,-2,-2,4,12,4 );



trightArm.setTextureOffset(72,12);
trightArm.addBox( -2,6,-8,2,2,14 );


ttrightArm.setTextureOffset(85,53);
ttrightArm.addBox( -2.5,6,-24,3,2,14 );


grightArm.setTextureOffset(85,53);
grightArm.addBox( -2,-2,-10,2,18,2 );

krightArm.setTextureOffset(-72,-12);
krightArm.addBox( -2,4,-34,2,6,24 );



kkrightArm.setTextureOffset(-72,-12);
kkrightArm.addBox( -2,3.4,-38,2,7.5,6 );



kkrightArm.addBox( -2,3.2,-42,2,7.5,4 );

kkrightArm.addBox( -2,2.8,-44,2,7.5,2 );

kkrightArm.addBox( -2,2.6,-46,2,6.5,2 );

kkrightArm.addBox( -2,2.3,-48,2,5.5,2 );

kkrightArm.addBox( -2,1.7,-50,2,4.5,2 );

kkrightArm.addBox( -2,1,-50,2,2.5,1 );






leftArm.setTextureOffset(40,16);
leftArm.addBox( -1,-2,-2,4,12,4 );
}








var good = Renderer.createHumanoidRenderer();

미호크Render(good);








function 미호크크Render(renderer)
{
var Model= renderer.getModel(); 

var head = Model.getPart("head"); 
var body = Model.getPart("body"); 
var rightArm = Model.getPart("rightArm"); 
var leftArm = Model.getPart("leftArm");
var rightLeg = Model.getPart("rightLeg");
var leftLeg = Model.getPart("leftLeg");
var trightArm = Model.getPart("body");
var ttrightArm = Model.getPart("body");
var grightArm = Model.getPart("body");
var krightArm = Model.getPart("body");
var kkrightArm = Model.getPart("body");

head.clear();
body.clear();
rightArm.clear();
leftArm.clear();
trightArm.clear();
ttrightArm.clear();
grightArm.clear();
krightArm.clear();
kkrightArm.clear();
rightLeg.clear();
leftLeg.clear();


head.setTextureSize(128, 128);
body.setTextureSize(128, 128);
rightLeg.setTextureSize(128, 128);
leftLeg.setTextureSize(128, 128);
rightArm.setTextureSize(128, 128);
leftArm.setTextureSize(128, 128);
trightArm.setTextureSize(128, 128);
ttrightArm.setTextureSize(128, 128);
grightArm.setTextureSize(125, 125);
krightArm.setTextureSize(500, 500);
kkrightArm.setTextureSize(128, 128);


head.setTextureOffset(0,0);
head.addBox( -4,-8,-4,8,8,8 );

head.setTextureOffset(32,0,true);
head.addBox(-4.2,-8.2,-4.2,8,8,8,0.4);

body.setTextureOffset(16,16);
body.addBox( -4,0,-2,8,12,4 );

rightLeg.setTextureOffset(0,16);
rightLeg.addBox( -2,0,-2,4,12,4 );

leftLeg.setTextureOffset(0,16);
leftLeg.addBox( -2,0,-2,4,12,4 );
 
rightArm.setTextureOffset(40,16);
rightArm.addBox( -3,-2,-2,4,12,4 );



trightArm.setTextureOffset(72,12);
trightArm.addBox( -1,-18,3,2,14,2 );



ttrightArm.setTextureOffset(85,53);
ttrightArm.addBox( -1,-2,2.5,2,14,3 );

grightArm.setTextureOffset(85,53);
grightArm.addBox( -9,-4,3,18,2,2);

krightArm.setTextureOffset(-72,-12);
krightArm.addBox( -3,-2,3,6,24,2 );












leftArm.setTextureOffset(40,16);
leftArm.addBox( -1,-2,-2,4,12,4 );
}








var rest = Renderer.createHumanoidRenderer();

미호크크Render(rest);












var SxS;


function add다크RenderType(renderer) 
{
var model = renderer.getModel();
////////////////////
    var head = model.getPart("head");
    var body = model.getPart("body");
    var rarm = model.getPart("rightArm");
    var larm = model.getPart("leftArm");
    var rleg = model.getPart("rightLeg");
    var lleg = model.getPart("leftLeg"); 
///////////////////
head.clear();
body.clear();
larm.clear();
rarm.clear();
rleg.clear();
lleg.clear();
///////////////////
head.setTextureOffset(32, 32);
body.setTextureOffset(32, 32);
larm.setTextureOffset(32, 32);
rarm.setTextureOffset(32, 32);
rleg.setTextureOffset(32, 32);
lleg.setTextureOffset(32, 32);
///////////////////
head.addBox(0, 0, 0, 0, 0,0);
body.addBox(0, 0,0,74,74,74);
larm.addBox(0, 0, 0, 0, 0, 0);
rarm.addBox(0, 0, 0, 0, 0, 0);
rleg.addBox(0, 0, 0, 0, 0, 0);
lleg.addBox(0, 0, 0, 0, 0, 0); 
}


var 다크RenderType = Renderer.createHumanoidRenderer();
add다크RenderType(다크RenderType);


function modTick()
{
var Sx = Entity.getX(SxS);
var Sy = Entity.getY(SxS);
var Sz = Entity.getZ(SxS);
var x=Player.getX();
var y=Player.getY();
var z=Player.getZ();
var et	=Entity.getAll();
if(getTile(Sx,Sy-1,Sz)!=0)
{
Entity.remove(SxS);
Entity.remove(380);

explode(Sx,Sy,Sz,3,true);
for(var t in et) { if(Math.abs(Entity.getX(et[t])-Sx)<5&&Math.abs(Entity.getY(et[t])-Sy)<5&&Math.abs(Entity.getZ(et[t])-Sz)<5&&et[t]!=Player.getEntity()&et[t]!=SxS&Entity.getEntityTypeId(et[t])<64){  Entity.setHealth(et[t],Entity.getHealth(et[t])-5);
}}}}


function attackHook(a,rest)
{
Entity.setRenderType(Mihawk,
good.renderType);
}





////////^///
function leaveGame()
{

}