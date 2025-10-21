gdjs.Fase_323Code = {};
gdjs.Fase_323Code.localVariables = [];
gdjs.Fase_323Code.idToCallbackMap = new Map();
gdjs.Fase_323Code.GDNewSpriteObjects1= [];
gdjs.Fase_323Code.GDNewSpriteObjects2= [];
gdjs.Fase_323Code.GDNewSpriteObjects3= [];
gdjs.Fase_323Code.GDEngrenagem_9595Objects1= [];
gdjs.Fase_323Code.GDEngrenagem_9595Objects2= [];
gdjs.Fase_323Code.GDEngrenagem_9595Objects3= [];
gdjs.Fase_323Code.GDBugObjects1= [];
gdjs.Fase_323Code.GDBugObjects2= [];
gdjs.Fase_323Code.GDBugObjects3= [];
gdjs.Fase_323Code.GDNewSprite2Objects1= [];
gdjs.Fase_323Code.GDNewSprite2Objects2= [];
gdjs.Fase_323Code.GDNewSprite2Objects3= [];
gdjs.Fase_323Code.GDNewSprite3Objects1= [];
gdjs.Fase_323Code.GDNewSprite3Objects2= [];
gdjs.Fase_323Code.GDNewSprite3Objects3= [];
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects1= [];
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects2= [];
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects3= [];
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95952Objects1= [];
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95952Objects2= [];
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95952Objects3= [];
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects1= [];
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects2= [];
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects3= [];
gdjs.Fase_323Code.GDPlayerObjects1= [];
gdjs.Fase_323Code.GDPlayerObjects2= [];
gdjs.Fase_323Code.GDPlayerObjects3= [];
gdjs.Fase_323Code.GDPlataforma_95951Objects1= [];
gdjs.Fase_323Code.GDPlataforma_95951Objects2= [];
gdjs.Fase_323Code.GDPlataforma_95951Objects3= [];
gdjs.Fase_323Code.GDPlataforma_95952Objects1= [];
gdjs.Fase_323Code.GDPlataforma_95952Objects2= [];
gdjs.Fase_323Code.GDPlataforma_95952Objects3= [];
gdjs.Fase_323Code.GDPlataforma_95953Objects1= [];
gdjs.Fase_323Code.GDPlataforma_95953Objects2= [];
gdjs.Fase_323Code.GDPlataforma_95953Objects3= [];
gdjs.Fase_323Code.GDPlataforma_95954Objects1= [];
gdjs.Fase_323Code.GDPlataforma_95954Objects2= [];
gdjs.Fase_323Code.GDPlataforma_95954Objects3= [];
gdjs.Fase_323Code.GDEscadaObjects1= [];
gdjs.Fase_323Code.GDEscadaObjects2= [];
gdjs.Fase_323Code.GDEscadaObjects3= [];
gdjs.Fase_323Code.GDEngrenagenObjects1= [];
gdjs.Fase_323Code.GDEngrenagenObjects2= [];
gdjs.Fase_323Code.GDEngrenagenObjects3= [];
gdjs.Fase_323Code.GDPlataforma_95955Objects1= [];
gdjs.Fase_323Code.GDPlataforma_95955Objects2= [];
gdjs.Fase_323Code.GDPlataforma_95955Objects3= [];


gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_323Code.GDPlayerObjects1});
gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDEngrenagem_95959595Objects1Objects = Hashtable.newFrom({"Engrenagem_": gdjs.Fase_323Code.GDEngrenagem_9595Objects1});
gdjs.Fase_323Code.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.Fase_323Code.GDBugObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Fase_323Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_323Code.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.Fase_323Code.GDNewSprite2Objects1[i].isCollidingWithPoint((( gdjs.Fase_323Code.GDBugObjects1.length === 0 ) ? 0 :gdjs.Fase_323Code.GDBugObjects1[0].getPointX("Checker")), (( gdjs.Fase_323Code.GDBugObjects1.length === 0 ) ? 0 :gdjs.Fase_323Code.GDBugObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Fase_323Code.GDNewSprite2Objects1[k] = gdjs.Fase_323Code.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.Fase_323Code.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_323Code.GDBugObjects1 */
{for(var i = 0, len = gdjs.Fase_323Code.GDBugObjects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDBugObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.Fase_323Code.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.Fase_323Code.GDBugObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Fase_323Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_323Code.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.Fase_323Code.GDNewSprite2Objects1[i].isCollidingWithPoint((( gdjs.Fase_323Code.GDBugObjects1.length === 0 ) ? 0 :gdjs.Fase_323Code.GDBugObjects1[0].getPointX("Checker")), (( gdjs.Fase_323Code.GDBugObjects1.length === 0 ) ? 0 :gdjs.Fase_323Code.GDBugObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Fase_323Code.GDNewSprite2Objects1[k] = gdjs.Fase_323Code.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.Fase_323Code.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_323Code.GDBugObjects1 */
{for(var i = 0, len = gdjs.Fase_323Code.GDBugObjects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDBugObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_323Code.GDPlayerObjects1});
gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDBugObjects1Objects = Hashtable.newFrom({"Bug": gdjs.Fase_323Code.GDBugObjects1});
gdjs.Fase_323Code.asyncCallback14887484 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_323Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Fase_323Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Fase_323Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Fase_323Code.GDPlayerObjects2[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Fase 3", false);
}
gdjs.Fase_323Code.localVariables.length = 0;
}
gdjs.Fase_323Code.idToCallbackMap.set(14887484, gdjs.Fase_323Code.asyncCallback14887484);
gdjs.Fase_323Code.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_323Code.localVariables);
for (const obj of gdjs.Fase_323Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Fase_323Code.asyncCallback14887484(runtimeScene, asyncObjectsList)), 14887484, asyncObjectsList);
}
}

}


};gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_323Code.GDPlayerObjects1});
gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDMaquina_95959595do_95959595tempo_95959595Objects1Objects = Hashtable.newFrom({"Maquina_do_tempo_": gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects1});
gdjs.Fase_323Code.asyncCallback14889476 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_323Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_3"), gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects3);
{for(var i = 0, len = gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects3.length ;i < len;++i) {
    gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects3[i].hide();
}
}
gdjs.Fase_323Code.localVariables.length = 0;
}
gdjs.Fase_323Code.idToCallbackMap.set(14889476, gdjs.Fase_323Code.asyncCallback14889476);
gdjs.Fase_323Code.eventsList3 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_323Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0), (runtimeScene) => (gdjs.Fase_323Code.asyncCallback14889476(runtimeScene, asyncObjectsList)), 14889476, asyncObjectsList);
}
}

}


};gdjs.Fase_323Code.asyncCallback14889236 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_323Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_2"), gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95952Objects2);
{for(var i = 0, len = gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95952Objects2.length ;i < len;++i) {
    gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95952Objects2[i].hide(false);
}
}

{ //Subevents
gdjs.Fase_323Code.eventsList3(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Fase_323Code.localVariables.length = 0;
}
gdjs.Fase_323Code.idToCallbackMap.set(14889236, gdjs.Fase_323Code.asyncCallback14889236);
gdjs.Fase_323Code.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_323Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2.5), (runtimeScene) => (gdjs.Fase_323Code.asyncCallback14889236(runtimeScene, asyncObjectsList)), 14889236, asyncObjectsList);
}
}

}


};gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_323Code.GDPlayerObjects1});
gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDMaquina_95959595do_95959595tempo_959595953Objects1Objects = Hashtable.newFrom({"Maquina_do_tempo_3": gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects1});
gdjs.Fase_323Code.asyncCallback14890948 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_323Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cutscene 4", false);
}
gdjs.Fase_323Code.localVariables.length = 0;
}
gdjs.Fase_323Code.idToCallbackMap.set(14890948, gdjs.Fase_323Code.asyncCallback14890948);
gdjs.Fase_323Code.eventsList5 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_323Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.Fase_323Code.asyncCallback14890948(runtimeScene, asyncObjectsList)), 14890948, asyncObjectsList);
}
}

}


};gdjs.Fase_323Code.asyncCallback14890196 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_323Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Fase_323Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Fase_323Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Fase_323Code.GDPlayerObjects2[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Fase_323Code.eventsList5(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Fase_323Code.localVariables.length = 0;
}
gdjs.Fase_323Code.idToCallbackMap.set(14890196, gdjs.Fase_323Code.asyncCallback14890196);
gdjs.Fase_323Code.eventsList6 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_323Code.localVariables);
for (const obj of gdjs.Fase_323Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1.5), (runtimeScene) => (gdjs.Fase_323Code.asyncCallback14890196(runtimeScene, asyncObjectsList)), 14890196, asyncObjectsList);
}
}

}


};gdjs.Fase_323Code.eventsList7 = function(runtimeScene) {

{

/* Reuse gdjs.Fase_323Code.GDBugObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Fase_323Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_323Code.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.Fase_323Code.GDNewSprite2Objects1[i].isCollidingWithPoint((( gdjs.Fase_323Code.GDBugObjects1.length === 0 ) ? 0 :gdjs.Fase_323Code.GDBugObjects1[0].getPointX("Checker")), (( gdjs.Fase_323Code.GDBugObjects1.length === 0 ) ? 0 :gdjs.Fase_323Code.GDBugObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Fase_323Code.GDNewSprite2Objects1[k] = gdjs.Fase_323Code.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.Fase_323Code.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_323Code.GDBugObjects1 */
{for(var i = 0, len = gdjs.Fase_323Code.GDBugObjects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDBugObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.Fase_323Code.eventsList8 = function(runtimeScene) {

{

/* Reuse gdjs.Fase_323Code.GDBugObjects1 */
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.Fase_323Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_323Code.GDNewSprite2Objects1.length;i<l;++i) {
    if ( gdjs.Fase_323Code.GDNewSprite2Objects1[i].isCollidingWithPoint((( gdjs.Fase_323Code.GDBugObjects1.length === 0 ) ? 0 :gdjs.Fase_323Code.GDBugObjects1[0].getPointX("Checker")), (( gdjs.Fase_323Code.GDBugObjects1.length === 0 ) ? 0 :gdjs.Fase_323Code.GDBugObjects1[0].getPointY("Checker"))) ) {
        isConditionTrue_0 = true;
        gdjs.Fase_323Code.GDNewSprite2Objects1[k] = gdjs.Fase_323Code.GDNewSprite2Objects1[i];
        ++k;
    }
}
gdjs.Fase_323Code.GDNewSprite2Objects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_323Code.GDBugObjects1 */
{for(var i = 0, len = gdjs.Fase_323Code.GDBugObjects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDBugObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Fase_323Code.GDPlayerObjects1});
gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDBugObjects1Objects = Hashtable.newFrom({"Bug": gdjs.Fase_323Code.GDBugObjects1});
gdjs.Fase_323Code.asyncCallback14558660 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Fase_323Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player"), gdjs.Fase_323Code.GDPlayerObjects2);

{for(var i = 0, len = gdjs.Fase_323Code.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Fase_323Code.GDPlayerObjects2[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Fase 3");
}
gdjs.Fase_323Code.localVariables.length = 0;
}
gdjs.Fase_323Code.idToCallbackMap.set(14558660, gdjs.Fase_323Code.asyncCallback14558660);
gdjs.Fase_323Code.eventsList9 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Fase_323Code.localVariables);
for (const obj of gdjs.Fase_323Code.GDPlayerObjects1) asyncObjectsList.addObject("Player", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2.5), (runtimeScene) => (gdjs.Fase_323Code.asyncCallback14558660(runtimeScene, asyncObjectsList)), 14558660, asyncObjectsList);
}
}

}


};gdjs.Fase_323Code.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "fase3.mp3", true, 40, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Escape");
if (isConditionTrue_0) {
{gdjs.evtTools.window.setFullScreen(runtimeScene, false, true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Engrenagem_"), gdjs.Fase_323Code.GDEngrenagem_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_323Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDPlayerObjects1Objects, gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDEngrenagem_95959595Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_323Code.GDEngrenagem_9595Objects1 */
gdjs.copyArray(runtimeScene.getObjects("Engrenagen"), gdjs.Fase_323Code.GDEngrenagenObjects1);
{for(var i = 0, len = gdjs.Fase_323Code.GDEngrenagem_9595Objects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDEngrenagem_9595Objects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "metal.mp3", false, 40, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.Fase_323Code.GDEngrenagenObjects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDEngrenagenObjects1[i].getBehavior("Text").setText("Engrenagens: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bug"), gdjs.Fase_323Code.GDBugObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_323Code.GDBugObjects1.length;i<l;++i) {
    if ( gdjs.Fase_323Code.GDBugObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Fase_323Code.GDBugObjects1[k] = gdjs.Fase_323Code.GDBugObjects1[i];
        ++k;
    }
}
gdjs.Fase_323Code.GDBugObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_323Code.GDBugObjects1 */
{for(var i = 0, len = gdjs.Fase_323Code.GDBugObjects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDBugObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.Fase_323Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bug"), gdjs.Fase_323Code.GDBugObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_323Code.GDBugObjects1.length;i<l;++i) {
    if ( !(gdjs.Fase_323Code.GDBugObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Fase_323Code.GDBugObjects1[k] = gdjs.Fase_323Code.GDBugObjects1[i];
        ++k;
    }
}
gdjs.Fase_323Code.GDBugObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_323Code.GDBugObjects1 */
{for(var i = 0, len = gdjs.Fase_323Code.GDBugObjects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDBugObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.Fase_323Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bug"), gdjs.Fase_323Code.GDBugObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_323Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDPlayerObjects1Objects, gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDBugObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14887084);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_323Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Fase_323Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDPlayerObjects1[i].activateBehavior("PlatformerObject", false);
}
}
{for(var i = 0, len = gdjs.Fase_323Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Death");
}
}

{ //Subevents
gdjs.Fase_323Code.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_"), gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_323Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDPlayerObjects1Objects, gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDMaquina_95959595do_95959595tempo_95959595Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 4);
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects1 */
{for(var i = 0, len = gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.Fase_323Code.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Maquina_do_tempo_3"), gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_323Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDPlayerObjects1Objects, gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDMaquina_95959595do_95959595tempo_959595953Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 4);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Fase_323Code.eventsList6(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bug"), gdjs.Fase_323Code.GDBugObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_323Code.GDBugObjects1.length;i<l;++i) {
    if ( gdjs.Fase_323Code.GDBugObjects1[i].getBehavior("Flippable").isFlippedX() ) {
        isConditionTrue_0 = true;
        gdjs.Fase_323Code.GDBugObjects1[k] = gdjs.Fase_323Code.GDBugObjects1[i];
        ++k;
    }
}
gdjs.Fase_323Code.GDBugObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_323Code.GDBugObjects1 */
{for(var i = 0, len = gdjs.Fase_323Code.GDBugObjects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDBugObjects1[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.Fase_323Code.eventsList7(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bug"), gdjs.Fase_323Code.GDBugObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Fase_323Code.GDBugObjects1.length;i<l;++i) {
    if ( !(gdjs.Fase_323Code.GDBugObjects1[i].getBehavior("Flippable").isFlippedX()) ) {
        isConditionTrue_0 = true;
        gdjs.Fase_323Code.GDBugObjects1[k] = gdjs.Fase_323Code.GDBugObjects1[i];
        ++k;
    }
}
gdjs.Fase_323Code.GDBugObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_323Code.GDBugObjects1 */
{for(var i = 0, len = gdjs.Fase_323Code.GDBugObjects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDBugObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.Fase_323Code.eventsList8(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bug"), gdjs.Fase_323Code.GDBugObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Fase_323Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDPlayerObjects1Objects, gdjs.Fase_323Code.mapOfGDgdjs_9546Fase_9595323Code_9546GDBugObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_323Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Fase_323Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Fase_323Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Death");
}
}

{ //Subevents
gdjs.Fase_323Code.eventsList9(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Fase_323Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Fase_323Code.GDNewSpriteObjects1.length = 0;
gdjs.Fase_323Code.GDNewSpriteObjects2.length = 0;
gdjs.Fase_323Code.GDNewSpriteObjects3.length = 0;
gdjs.Fase_323Code.GDEngrenagem_9595Objects1.length = 0;
gdjs.Fase_323Code.GDEngrenagem_9595Objects2.length = 0;
gdjs.Fase_323Code.GDEngrenagem_9595Objects3.length = 0;
gdjs.Fase_323Code.GDBugObjects1.length = 0;
gdjs.Fase_323Code.GDBugObjects2.length = 0;
gdjs.Fase_323Code.GDBugObjects3.length = 0;
gdjs.Fase_323Code.GDNewSprite2Objects1.length = 0;
gdjs.Fase_323Code.GDNewSprite2Objects2.length = 0;
gdjs.Fase_323Code.GDNewSprite2Objects3.length = 0;
gdjs.Fase_323Code.GDNewSprite3Objects1.length = 0;
gdjs.Fase_323Code.GDNewSprite3Objects2.length = 0;
gdjs.Fase_323Code.GDNewSprite3Objects3.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects1.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects2.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects3.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95952Objects1.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95952Objects2.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95952Objects3.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects1.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects2.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects3.length = 0;
gdjs.Fase_323Code.GDPlayerObjects1.length = 0;
gdjs.Fase_323Code.GDPlayerObjects2.length = 0;
gdjs.Fase_323Code.GDPlayerObjects3.length = 0;
gdjs.Fase_323Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Fase_323Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Fase_323Code.GDPlataforma_95951Objects3.length = 0;
gdjs.Fase_323Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Fase_323Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Fase_323Code.GDPlataforma_95952Objects3.length = 0;
gdjs.Fase_323Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Fase_323Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Fase_323Code.GDPlataforma_95953Objects3.length = 0;
gdjs.Fase_323Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Fase_323Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Fase_323Code.GDPlataforma_95954Objects3.length = 0;
gdjs.Fase_323Code.GDEscadaObjects1.length = 0;
gdjs.Fase_323Code.GDEscadaObjects2.length = 0;
gdjs.Fase_323Code.GDEscadaObjects3.length = 0;
gdjs.Fase_323Code.GDEngrenagenObjects1.length = 0;
gdjs.Fase_323Code.GDEngrenagenObjects2.length = 0;
gdjs.Fase_323Code.GDEngrenagenObjects3.length = 0;
gdjs.Fase_323Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Fase_323Code.GDPlataforma_95955Objects2.length = 0;
gdjs.Fase_323Code.GDPlataforma_95955Objects3.length = 0;

gdjs.Fase_323Code.eventsList10(runtimeScene);
gdjs.Fase_323Code.GDNewSpriteObjects1.length = 0;
gdjs.Fase_323Code.GDNewSpriteObjects2.length = 0;
gdjs.Fase_323Code.GDNewSpriteObjects3.length = 0;
gdjs.Fase_323Code.GDEngrenagem_9595Objects1.length = 0;
gdjs.Fase_323Code.GDEngrenagem_9595Objects2.length = 0;
gdjs.Fase_323Code.GDEngrenagem_9595Objects3.length = 0;
gdjs.Fase_323Code.GDBugObjects1.length = 0;
gdjs.Fase_323Code.GDBugObjects2.length = 0;
gdjs.Fase_323Code.GDBugObjects3.length = 0;
gdjs.Fase_323Code.GDNewSprite2Objects1.length = 0;
gdjs.Fase_323Code.GDNewSprite2Objects2.length = 0;
gdjs.Fase_323Code.GDNewSprite2Objects3.length = 0;
gdjs.Fase_323Code.GDNewSprite3Objects1.length = 0;
gdjs.Fase_323Code.GDNewSprite3Objects2.length = 0;
gdjs.Fase_323Code.GDNewSprite3Objects3.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects1.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects2.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_9595Objects3.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95952Objects1.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95952Objects2.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95952Objects3.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects1.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects2.length = 0;
gdjs.Fase_323Code.GDMaquina_9595do_9595tempo_95953Objects3.length = 0;
gdjs.Fase_323Code.GDPlayerObjects1.length = 0;
gdjs.Fase_323Code.GDPlayerObjects2.length = 0;
gdjs.Fase_323Code.GDPlayerObjects3.length = 0;
gdjs.Fase_323Code.GDPlataforma_95951Objects1.length = 0;
gdjs.Fase_323Code.GDPlataforma_95951Objects2.length = 0;
gdjs.Fase_323Code.GDPlataforma_95951Objects3.length = 0;
gdjs.Fase_323Code.GDPlataforma_95952Objects1.length = 0;
gdjs.Fase_323Code.GDPlataforma_95952Objects2.length = 0;
gdjs.Fase_323Code.GDPlataforma_95952Objects3.length = 0;
gdjs.Fase_323Code.GDPlataforma_95953Objects1.length = 0;
gdjs.Fase_323Code.GDPlataforma_95953Objects2.length = 0;
gdjs.Fase_323Code.GDPlataforma_95953Objects3.length = 0;
gdjs.Fase_323Code.GDPlataforma_95954Objects1.length = 0;
gdjs.Fase_323Code.GDPlataforma_95954Objects2.length = 0;
gdjs.Fase_323Code.GDPlataforma_95954Objects3.length = 0;
gdjs.Fase_323Code.GDEscadaObjects1.length = 0;
gdjs.Fase_323Code.GDEscadaObjects2.length = 0;
gdjs.Fase_323Code.GDEscadaObjects3.length = 0;
gdjs.Fase_323Code.GDEngrenagenObjects1.length = 0;
gdjs.Fase_323Code.GDEngrenagenObjects2.length = 0;
gdjs.Fase_323Code.GDEngrenagenObjects3.length = 0;
gdjs.Fase_323Code.GDPlataforma_95955Objects1.length = 0;
gdjs.Fase_323Code.GDPlataforma_95955Objects2.length = 0;
gdjs.Fase_323Code.GDPlataforma_95955Objects3.length = 0;


return;

}

gdjs['Fase_323Code'] = gdjs.Fase_323Code;
