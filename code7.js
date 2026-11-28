gdjs.level_322Code = {};
gdjs.level_322Code.localVariables = [];
gdjs.level_322Code.idToCallbackMap = new Map();
gdjs.level_322Code.GDMULAIObjects1= [];
gdjs.level_322Code.GDMULAIObjects2= [];
gdjs.level_322Code.GDKEMBALIObjects1= [];
gdjs.level_322Code.GDKEMBALIObjects2= [];
gdjs.level_322Code.GDNewSprite2Objects1= [];
gdjs.level_322Code.GDNewSprite2Objects2= [];
gdjs.level_322Code.GDNewTextObjects1= [];
gdjs.level_322Code.GDNewTextObjects2= [];
gdjs.level_322Code.GDRPG_9595Urban_959532x32Objects1= [];
gdjs.level_322Code.GDRPG_9595Urban_959532x32Objects2= [];
gdjs.level_322Code.GDRPG_9595Urban_959516x16Objects1= [];
gdjs.level_322Code.GDRPG_9595Urban_959516x16Objects2= [];
gdjs.level_322Code.GDRPG_9595Urban_959532x33Objects1= [];
gdjs.level_322Code.GDRPG_9595Urban_959532x33Objects2= [];
gdjs.level_322Code.GDBuilding_9595RedObjects1= [];
gdjs.level_322Code.GDBuilding_9595RedObjects2= [];
gdjs.level_322Code.GDBuilding_9595OrangeObjects1= [];
gdjs.level_322Code.GDBuilding_9595OrangeObjects2= [];
gdjs.level_322Code.GDCanObjects1= [];
gdjs.level_322Code.GDCanObjects2= [];
gdjs.level_322Code.GDNewSpriteObjects1= [];
gdjs.level_322Code.GDNewSpriteObjects2= [];
gdjs.level_322Code.GDTree_9595OrangeObjects1= [];
gdjs.level_322Code.GDTree_9595OrangeObjects2= [];
gdjs.level_322Code.GDStallObjects1= [];
gdjs.level_322Code.GDStallObjects2= [];
gdjs.level_322Code.GDTrash_9595BagObjects1= [];
gdjs.level_322Code.GDTrash_9595BagObjects2= [];
gdjs.level_322Code.GDShelfObjects1= [];
gdjs.level_322Code.GDShelfObjects2= [];


gdjs.level_322Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MULAI"), gdjs.level_322Code.GDMULAIObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level_322Code.GDMULAIObjects1.length;i<l;++i) {
    if ( gdjs.level_322Code.GDMULAIObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.level_322Code.GDMULAIObjects1[k] = gdjs.level_322Code.GDMULAIObjects1[i];
        ++k;
    }
}
gdjs.level_322Code.GDMULAIObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level dua", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("KEMBALI"), gdjs.level_322Code.GDKEMBALIObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level_322Code.GDKEMBALIObjects1.length;i<l;++i) {
    if ( gdjs.level_322Code.GDKEMBALIObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.level_322Code.GDKEMBALIObjects1[k] = gdjs.level_322Code.GDKEMBALIObjects1[i];
        ++k;
    }
}
gdjs.level_322Code.GDKEMBALIObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level satu", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "boba date ♫ cute background music (royalty free).mp3", 1, true, 50, 1);
}
}

}


};

gdjs.level_322Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.level_322Code.GDMULAIObjects1.length = 0;
gdjs.level_322Code.GDMULAIObjects2.length = 0;
gdjs.level_322Code.GDKEMBALIObjects1.length = 0;
gdjs.level_322Code.GDKEMBALIObjects2.length = 0;
gdjs.level_322Code.GDNewSprite2Objects1.length = 0;
gdjs.level_322Code.GDNewSprite2Objects2.length = 0;
gdjs.level_322Code.GDNewTextObjects1.length = 0;
gdjs.level_322Code.GDNewTextObjects2.length = 0;
gdjs.level_322Code.GDRPG_9595Urban_959532x32Objects1.length = 0;
gdjs.level_322Code.GDRPG_9595Urban_959532x32Objects2.length = 0;
gdjs.level_322Code.GDRPG_9595Urban_959516x16Objects1.length = 0;
gdjs.level_322Code.GDRPG_9595Urban_959516x16Objects2.length = 0;
gdjs.level_322Code.GDRPG_9595Urban_959532x33Objects1.length = 0;
gdjs.level_322Code.GDRPG_9595Urban_959532x33Objects2.length = 0;
gdjs.level_322Code.GDBuilding_9595RedObjects1.length = 0;
gdjs.level_322Code.GDBuilding_9595RedObjects2.length = 0;
gdjs.level_322Code.GDBuilding_9595OrangeObjects1.length = 0;
gdjs.level_322Code.GDBuilding_9595OrangeObjects2.length = 0;
gdjs.level_322Code.GDCanObjects1.length = 0;
gdjs.level_322Code.GDCanObjects2.length = 0;
gdjs.level_322Code.GDNewSpriteObjects1.length = 0;
gdjs.level_322Code.GDNewSpriteObjects2.length = 0;
gdjs.level_322Code.GDTree_9595OrangeObjects1.length = 0;
gdjs.level_322Code.GDTree_9595OrangeObjects2.length = 0;
gdjs.level_322Code.GDStallObjects1.length = 0;
gdjs.level_322Code.GDStallObjects2.length = 0;
gdjs.level_322Code.GDTrash_9595BagObjects1.length = 0;
gdjs.level_322Code.GDTrash_9595BagObjects2.length = 0;
gdjs.level_322Code.GDShelfObjects1.length = 0;
gdjs.level_322Code.GDShelfObjects2.length = 0;

gdjs.level_322Code.eventsList0(runtimeScene);
gdjs.level_322Code.GDMULAIObjects1.length = 0;
gdjs.level_322Code.GDMULAIObjects2.length = 0;
gdjs.level_322Code.GDKEMBALIObjects1.length = 0;
gdjs.level_322Code.GDKEMBALIObjects2.length = 0;
gdjs.level_322Code.GDNewSprite2Objects1.length = 0;
gdjs.level_322Code.GDNewSprite2Objects2.length = 0;
gdjs.level_322Code.GDNewTextObjects1.length = 0;
gdjs.level_322Code.GDNewTextObjects2.length = 0;
gdjs.level_322Code.GDRPG_9595Urban_959532x32Objects1.length = 0;
gdjs.level_322Code.GDRPG_9595Urban_959532x32Objects2.length = 0;
gdjs.level_322Code.GDRPG_9595Urban_959516x16Objects1.length = 0;
gdjs.level_322Code.GDRPG_9595Urban_959516x16Objects2.length = 0;
gdjs.level_322Code.GDRPG_9595Urban_959532x33Objects1.length = 0;
gdjs.level_322Code.GDRPG_9595Urban_959532x33Objects2.length = 0;
gdjs.level_322Code.GDBuilding_9595RedObjects1.length = 0;
gdjs.level_322Code.GDBuilding_9595RedObjects2.length = 0;
gdjs.level_322Code.GDBuilding_9595OrangeObjects1.length = 0;
gdjs.level_322Code.GDBuilding_9595OrangeObjects2.length = 0;
gdjs.level_322Code.GDCanObjects1.length = 0;
gdjs.level_322Code.GDCanObjects2.length = 0;
gdjs.level_322Code.GDNewSpriteObjects1.length = 0;
gdjs.level_322Code.GDNewSpriteObjects2.length = 0;
gdjs.level_322Code.GDTree_9595OrangeObjects1.length = 0;
gdjs.level_322Code.GDTree_9595OrangeObjects2.length = 0;
gdjs.level_322Code.GDStallObjects1.length = 0;
gdjs.level_322Code.GDStallObjects2.length = 0;
gdjs.level_322Code.GDTrash_9595BagObjects1.length = 0;
gdjs.level_322Code.GDTrash_9595BagObjects2.length = 0;
gdjs.level_322Code.GDShelfObjects1.length = 0;
gdjs.level_322Code.GDShelfObjects2.length = 0;


return;

}

gdjs['level_322Code'] = gdjs.level_322Code;
