gdjs.MenuCode = {};
gdjs.MenuCode.localVariables = [];
gdjs.MenuCode.idToCallbackMap = new Map();
gdjs.MenuCode.GDNewSprite2Objects1= [];
gdjs.MenuCode.GDNewSprite2Objects2= [];
gdjs.MenuCode.GDNewSprite3Objects1= [];
gdjs.MenuCode.GDNewSprite3Objects2= [];
gdjs.MenuCode.GDlogo2Objects1= [];
gdjs.MenuCode.GDlogo2Objects2= [];
gdjs.MenuCode.GDlogo3Objects1= [];
gdjs.MenuCode.GDlogo3Objects2= [];
gdjs.MenuCode.GDPlayerObjects1= [];
gdjs.MenuCode.GDPlayerObjects2= [];
gdjs.MenuCode.GDPlataforma_95951Objects1= [];
gdjs.MenuCode.GDPlataforma_95951Objects2= [];
gdjs.MenuCode.GDPlataforma_95952Objects1= [];
gdjs.MenuCode.GDPlataforma_95952Objects2= [];
gdjs.MenuCode.GDPlataforma_95953Objects1= [];
gdjs.MenuCode.GDPlataforma_95953Objects2= [];
gdjs.MenuCode.GDPlataforma_95954Objects1= [];
gdjs.MenuCode.GDPlataforma_95954Objects2= [];
gdjs.MenuCode.GDEscadaObjects1= [];
gdjs.MenuCode.GDEscadaObjects2= [];
gdjs.MenuCode.GDEngrenagenObjects1= [];
gdjs.MenuCode.GDEngrenagenObjects2= [];
gdjs.MenuCode.GDPlataforma_95955Objects1= [];
gdjs.MenuCode.GDPlataforma_95955Objects2= [];


gdjs.MenuCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "menu.mp3", true, 50, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("logo2"), gdjs.MenuCode.GDlogo2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDlogo2Objects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDlogo2Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDlogo2Objects1[k] = gdjs.MenuCode.GDlogo2Objects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDlogo2Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cutscene 1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("logo3"), gdjs.MenuCode.GDlogo3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDlogo3Objects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDlogo3Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDlogo3Objects1[k] = gdjs.MenuCode.GDlogo3Objects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDlogo3Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {
{gdjs.evtTools.window.setFullScreen(runtimeScene, false, false);
}
}

}


{



}


};

gdjs.MenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MenuCode.GDNewSprite2Objects1.length = 0;
gdjs.MenuCode.GDNewSprite2Objects2.length = 0;
gdjs.MenuCode.GDNewSprite3Objects1.length = 0;
gdjs.MenuCode.GDNewSprite3Objects2.length = 0;
gdjs.MenuCode.GDlogo2Objects1.length = 0;
gdjs.MenuCode.GDlogo2Objects2.length = 0;
gdjs.MenuCode.GDlogo3Objects1.length = 0;
gdjs.MenuCode.GDlogo3Objects2.length = 0;
gdjs.MenuCode.GDPlayerObjects1.length = 0;
gdjs.MenuCode.GDPlayerObjects2.length = 0;
gdjs.MenuCode.GDPlataforma_95951Objects1.length = 0;
gdjs.MenuCode.GDPlataforma_95951Objects2.length = 0;
gdjs.MenuCode.GDPlataforma_95952Objects1.length = 0;
gdjs.MenuCode.GDPlataforma_95952Objects2.length = 0;
gdjs.MenuCode.GDPlataforma_95953Objects1.length = 0;
gdjs.MenuCode.GDPlataforma_95953Objects2.length = 0;
gdjs.MenuCode.GDPlataforma_95954Objects1.length = 0;
gdjs.MenuCode.GDPlataforma_95954Objects2.length = 0;
gdjs.MenuCode.GDEscadaObjects1.length = 0;
gdjs.MenuCode.GDEscadaObjects2.length = 0;
gdjs.MenuCode.GDEngrenagenObjects1.length = 0;
gdjs.MenuCode.GDEngrenagenObjects2.length = 0;
gdjs.MenuCode.GDPlataforma_95955Objects1.length = 0;
gdjs.MenuCode.GDPlataforma_95955Objects2.length = 0;

gdjs.MenuCode.eventsList0(runtimeScene);
gdjs.MenuCode.GDNewSprite2Objects1.length = 0;
gdjs.MenuCode.GDNewSprite2Objects2.length = 0;
gdjs.MenuCode.GDNewSprite3Objects1.length = 0;
gdjs.MenuCode.GDNewSprite3Objects2.length = 0;
gdjs.MenuCode.GDlogo2Objects1.length = 0;
gdjs.MenuCode.GDlogo2Objects2.length = 0;
gdjs.MenuCode.GDlogo3Objects1.length = 0;
gdjs.MenuCode.GDlogo3Objects2.length = 0;
gdjs.MenuCode.GDPlayerObjects1.length = 0;
gdjs.MenuCode.GDPlayerObjects2.length = 0;
gdjs.MenuCode.GDPlataforma_95951Objects1.length = 0;
gdjs.MenuCode.GDPlataforma_95951Objects2.length = 0;
gdjs.MenuCode.GDPlataforma_95952Objects1.length = 0;
gdjs.MenuCode.GDPlataforma_95952Objects2.length = 0;
gdjs.MenuCode.GDPlataforma_95953Objects1.length = 0;
gdjs.MenuCode.GDPlataforma_95953Objects2.length = 0;
gdjs.MenuCode.GDPlataforma_95954Objects1.length = 0;
gdjs.MenuCode.GDPlataforma_95954Objects2.length = 0;
gdjs.MenuCode.GDEscadaObjects1.length = 0;
gdjs.MenuCode.GDEscadaObjects2.length = 0;
gdjs.MenuCode.GDEngrenagenObjects1.length = 0;
gdjs.MenuCode.GDEngrenagenObjects2.length = 0;
gdjs.MenuCode.GDPlataforma_95955Objects1.length = 0;
gdjs.MenuCode.GDPlataforma_95955Objects2.length = 0;


return;

}

gdjs['MenuCode'] = gdjs.MenuCode;
