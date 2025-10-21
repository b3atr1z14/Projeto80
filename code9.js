gdjs.Cutscene_325Code = {};
gdjs.Cutscene_325Code.localVariables = [];
gdjs.Cutscene_325Code.idToCallbackMap = new Map();
gdjs.Cutscene_325Code.GDNewVideoObjects1= [];
gdjs.Cutscene_325Code.GDNewVideoObjects2= [];
gdjs.Cutscene_325Code.GDPlayerObjects1= [];
gdjs.Cutscene_325Code.GDPlayerObjects2= [];
gdjs.Cutscene_325Code.GDPlataforma_95951Objects1= [];
gdjs.Cutscene_325Code.GDPlataforma_95951Objects2= [];
gdjs.Cutscene_325Code.GDPlataforma_95952Objects1= [];
gdjs.Cutscene_325Code.GDPlataforma_95952Objects2= [];
gdjs.Cutscene_325Code.GDPlataforma_95953Objects1= [];
gdjs.Cutscene_325Code.GDPlataforma_95953Objects2= [];
gdjs.Cutscene_325Code.GDPlataforma_95954Objects1= [];
gdjs.Cutscene_325Code.GDPlataforma_95954Objects2= [];
gdjs.Cutscene_325Code.GDEscadaObjects1= [];
gdjs.Cutscene_325Code.GDEscadaObjects2= [];
gdjs.Cutscene_325Code.GDEngrenagenObjects1= [];
gdjs.Cutscene_325Code.GDEngrenagenObjects2= [];
gdjs.Cutscene_325Code.GDPlataforma_95955Objects1= [];
gdjs.Cutscene_325Code.GDPlataforma_95955Objects2= [];


gdjs.Cutscene_325Code.asyncCallback11107428 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Cutscene_325Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Fase 5", false);
}
gdjs.Cutscene_325Code.localVariables.length = 0;
}
gdjs.Cutscene_325Code.idToCallbackMap.set(11107428, gdjs.Cutscene_325Code.asyncCallback11107428);
gdjs.Cutscene_325Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Cutscene_325Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(10), (runtimeScene) => (gdjs.Cutscene_325Code.asyncCallback11107428(runtimeScene, asyncObjectsList)), 11107428, asyncObjectsList);
}
}

}


};gdjs.Cutscene_325Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewVideo"), gdjs.Cutscene_325Code.GDNewVideoObjects1);
{for(var i = 0, len = gdjs.Cutscene_325Code.GDNewVideoObjects1.length ;i < len;++i) {
    gdjs.Cutscene_325Code.GDNewVideoObjects1[i].play();
}
}

{ //Subevents
gdjs.Cutscene_325Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Cutscene_325Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cutscene_325Code.GDNewVideoObjects1.length = 0;
gdjs.Cutscene_325Code.GDNewVideoObjects2.length = 0;
gdjs.Cutscene_325Code.GDPlayerObjects1.length = 0;
gdjs.Cutscene_325Code.GDPlayerObjects2.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Cutscene_325Code.GDEscadaObjects1.length = 0;
gdjs.Cutscene_325Code.GDEscadaObjects2.length = 0;
gdjs.Cutscene_325Code.GDEngrenagenObjects1.length = 0;
gdjs.Cutscene_325Code.GDEngrenagenObjects2.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95955Objects2.length = 0;

gdjs.Cutscene_325Code.eventsList1(runtimeScene);
gdjs.Cutscene_325Code.GDNewVideoObjects1.length = 0;
gdjs.Cutscene_325Code.GDNewVideoObjects2.length = 0;
gdjs.Cutscene_325Code.GDPlayerObjects1.length = 0;
gdjs.Cutscene_325Code.GDPlayerObjects2.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Cutscene_325Code.GDEscadaObjects1.length = 0;
gdjs.Cutscene_325Code.GDEscadaObjects2.length = 0;
gdjs.Cutscene_325Code.GDEngrenagenObjects1.length = 0;
gdjs.Cutscene_325Code.GDEngrenagenObjects2.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Cutscene_325Code.GDPlataforma_95955Objects2.length = 0;


return;

}

gdjs['Cutscene_325Code'] = gdjs.Cutscene_325Code;
