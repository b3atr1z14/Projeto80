gdjs.Cutscene_324Code = {};
gdjs.Cutscene_324Code.localVariables = [];
gdjs.Cutscene_324Code.idToCallbackMap = new Map();
gdjs.Cutscene_324Code.GDNewVideoObjects1= [];
gdjs.Cutscene_324Code.GDNewVideoObjects2= [];
gdjs.Cutscene_324Code.GDPlayerObjects1= [];
gdjs.Cutscene_324Code.GDPlayerObjects2= [];
gdjs.Cutscene_324Code.GDPlataforma_95951Objects1= [];
gdjs.Cutscene_324Code.GDPlataforma_95951Objects2= [];
gdjs.Cutscene_324Code.GDPlataforma_95952Objects1= [];
gdjs.Cutscene_324Code.GDPlataforma_95952Objects2= [];
gdjs.Cutscene_324Code.GDPlataforma_95953Objects1= [];
gdjs.Cutscene_324Code.GDPlataforma_95953Objects2= [];
gdjs.Cutscene_324Code.GDPlataforma_95954Objects1= [];
gdjs.Cutscene_324Code.GDPlataforma_95954Objects2= [];
gdjs.Cutscene_324Code.GDEscadaObjects1= [];
gdjs.Cutscene_324Code.GDEscadaObjects2= [];
gdjs.Cutscene_324Code.GDEngrenagenObjects1= [];
gdjs.Cutscene_324Code.GDEngrenagenObjects2= [];
gdjs.Cutscene_324Code.GDPlataforma_95955Objects1= [];
gdjs.Cutscene_324Code.GDPlataforma_95955Objects2= [];


gdjs.Cutscene_324Code.asyncCallback15446308 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Cutscene_324Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "fase 4", false);
}
gdjs.Cutscene_324Code.localVariables.length = 0;
}
gdjs.Cutscene_324Code.idToCallbackMap.set(15446308, gdjs.Cutscene_324Code.asyncCallback15446308);
gdjs.Cutscene_324Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Cutscene_324Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(10), (runtimeScene) => (gdjs.Cutscene_324Code.asyncCallback15446308(runtimeScene, asyncObjectsList)), 15446308, asyncObjectsList);
}
}

}


};gdjs.Cutscene_324Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewVideo"), gdjs.Cutscene_324Code.GDNewVideoObjects1);
{for(var i = 0, len = gdjs.Cutscene_324Code.GDNewVideoObjects1.length ;i < len;++i) {
    gdjs.Cutscene_324Code.GDNewVideoObjects1[i].play();
}
}

{ //Subevents
gdjs.Cutscene_324Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Cutscene_324Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cutscene_324Code.GDNewVideoObjects1.length = 0;
gdjs.Cutscene_324Code.GDNewVideoObjects2.length = 0;
gdjs.Cutscene_324Code.GDPlayerObjects1.length = 0;
gdjs.Cutscene_324Code.GDPlayerObjects2.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Cutscene_324Code.GDEscadaObjects1.length = 0;
gdjs.Cutscene_324Code.GDEscadaObjects2.length = 0;
gdjs.Cutscene_324Code.GDEngrenagenObjects1.length = 0;
gdjs.Cutscene_324Code.GDEngrenagenObjects2.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95955Objects2.length = 0;

gdjs.Cutscene_324Code.eventsList1(runtimeScene);
gdjs.Cutscene_324Code.GDNewVideoObjects1.length = 0;
gdjs.Cutscene_324Code.GDNewVideoObjects2.length = 0;
gdjs.Cutscene_324Code.GDPlayerObjects1.length = 0;
gdjs.Cutscene_324Code.GDPlayerObjects2.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Cutscene_324Code.GDEscadaObjects1.length = 0;
gdjs.Cutscene_324Code.GDEscadaObjects2.length = 0;
gdjs.Cutscene_324Code.GDEngrenagenObjects1.length = 0;
gdjs.Cutscene_324Code.GDEngrenagenObjects2.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Cutscene_324Code.GDPlataforma_95955Objects2.length = 0;


return;

}

gdjs['Cutscene_324Code'] = gdjs.Cutscene_324Code;
