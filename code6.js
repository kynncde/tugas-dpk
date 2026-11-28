gdjs.level1Code = {};
gdjs.level1Code.localVariables = [];
gdjs.level1Code.idToCallbackMap = new Map();
gdjs.level1Code.GDNewSprite2Objects1= [];
gdjs.level1Code.GDNewSprite2Objects2= [];
gdjs.level1Code.GDMULAIObjects1= [];
gdjs.level1Code.GDMULAIObjects2= [];
gdjs.level1Code.GDKEMBALIObjects1= [];
gdjs.level1Code.GDKEMBALIObjects2= [];
gdjs.level1Code.GDNewSprite3Objects1= [];
gdjs.level1Code.GDNewSprite3Objects2= [];
gdjs.level1Code.GDNewTextObjects1= [];
gdjs.level1Code.GDNewTextObjects2= [];
gdjs.level1Code.GDRPG_9595Urban_959532x32Objects1= [];
gdjs.level1Code.GDRPG_9595Urban_959532x32Objects2= [];
gdjs.level1Code.GDRPG_9595Urban_959516x16Objects1= [];
gdjs.level1Code.GDRPG_9595Urban_959516x16Objects2= [];
gdjs.level1Code.GDRPG_9595Urban_959532x33Objects1= [];
gdjs.level1Code.GDRPG_9595Urban_959532x33Objects2= [];
gdjs.level1Code.GDBuilding_9595RedObjects1= [];
gdjs.level1Code.GDBuilding_9595RedObjects2= [];
gdjs.level1Code.GDBuilding_9595OrangeObjects1= [];
gdjs.level1Code.GDBuilding_9595OrangeObjects2= [];
gdjs.level1Code.GDCanObjects1= [];
gdjs.level1Code.GDCanObjects2= [];
gdjs.level1Code.GDNewSpriteObjects1= [];
gdjs.level1Code.GDNewSpriteObjects2= [];
gdjs.level1Code.GDTree_9595OrangeObjects1= [];
gdjs.level1Code.GDTree_9595OrangeObjects2= [];
gdjs.level1Code.GDStallObjects1= [];
gdjs.level1Code.GDStallObjects2= [];
gdjs.level1Code.GDTrash_9595BagObjects1= [];
gdjs.level1Code.GDTrash_9595BagObjects2= [];
gdjs.level1Code.GDShelfObjects1= [];
gdjs.level1Code.GDShelfObjects2= [];


gdjs.level1Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MULAI"), gdjs.level1Code.GDMULAIObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level1Code.GDMULAIObjects1.length;i<l;++i) {
    if ( gdjs.level1Code.GDMULAIObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.level1Code.GDMULAIObjects1[k] = gdjs.level1Code.GDMULAIObjects1[i];
        ++k;
    }
}
gdjs.level1Code.GDMULAIObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level satu", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("KEMBALI"), gdjs.level1Code.GDKEMBALIObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.level1Code.GDKEMBALIObjects1.length;i<l;++i) {
    if ( gdjs.level1Code.GDKEMBALIObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.level1Code.GDKEMBALIObjects1[k] = gdjs.level1Code.GDKEMBALIObjects1[i];
        ++k;
    }
}
gdjs.level1Code.GDKEMBALIObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "judul", false);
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

gdjs.level1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.level1Code.GDNewSprite2Objects1.length = 0;
gdjs.level1Code.GDNewSprite2Objects2.length = 0;
gdjs.level1Code.GDMULAIObjects1.length = 0;
gdjs.level1Code.GDMULAIObjects2.length = 0;
gdjs.level1Code.GDKEMBALIObjects1.length = 0;
gdjs.level1Code.GDKEMBALIObjects2.length = 0;
gdjs.level1Code.GDNewSprite3Objects1.length = 0;
gdjs.level1Code.GDNewSprite3Objects2.length = 0;
gdjs.level1Code.GDNewTextObjects1.length = 0;
gdjs.level1Code.GDNewTextObjects2.length = 0;
gdjs.level1Code.GDRPG_9595Urban_959532x32Objects1.length = 0;
gdjs.level1Code.GDRPG_9595Urban_959532x32Objects2.length = 0;
gdjs.level1Code.GDRPG_9595Urban_959516x16Objects1.length = 0;
gdjs.level1Code.GDRPG_9595Urban_959516x16Objects2.length = 0;
gdjs.level1Code.GDRPG_9595Urban_959532x33Objects1.length = 0;
gdjs.level1Code.GDRPG_9595Urban_959532x33Objects2.length = 0;
gdjs.level1Code.GDBuilding_9595RedObjects1.length = 0;
gdjs.level1Code.GDBuilding_9595RedObjects2.length = 0;
gdjs.level1Code.GDBuilding_9595OrangeObjects1.length = 0;
gdjs.level1Code.GDBuilding_9595OrangeObjects2.length = 0;
gdjs.level1Code.GDCanObjects1.length = 0;
gdjs.level1Code.GDCanObjects2.length = 0;
gdjs.level1Code.GDNewSpriteObjects1.length = 0;
gdjs.level1Code.GDNewSpriteObjects2.length = 0;
gdjs.level1Code.GDTree_9595OrangeObjects1.length = 0;
gdjs.level1Code.GDTree_9595OrangeObjects2.length = 0;
gdjs.level1Code.GDStallObjects1.length = 0;
gdjs.level1Code.GDStallObjects2.length = 0;
gdjs.level1Code.GDTrash_9595BagObjects1.length = 0;
gdjs.level1Code.GDTrash_9595BagObjects2.length = 0;
gdjs.level1Code.GDShelfObjects1.length = 0;
gdjs.level1Code.GDShelfObjects2.length = 0;

gdjs.level1Code.eventsList0(runtimeScene);
gdjs.level1Code.GDNewSprite2Objects1.length = 0;
gdjs.level1Code.GDNewSprite2Objects2.length = 0;
gdjs.level1Code.GDMULAIObjects1.length = 0;
gdjs.level1Code.GDMULAIObjects2.length = 0;
gdjs.level1Code.GDKEMBALIObjects1.length = 0;
gdjs.level1Code.GDKEMBALIObjects2.length = 0;
gdjs.level1Code.GDNewSprite3Objects1.length = 0;
gdjs.level1Code.GDNewSprite3Objects2.length = 0;
gdjs.level1Code.GDNewTextObjects1.length = 0;
gdjs.level1Code.GDNewTextObjects2.length = 0;
gdjs.level1Code.GDRPG_9595Urban_959532x32Objects1.length = 0;
gdjs.level1Code.GDRPG_9595Urban_959532x32Objects2.length = 0;
gdjs.level1Code.GDRPG_9595Urban_959516x16Objects1.length = 0;
gdjs.level1Code.GDRPG_9595Urban_959516x16Objects2.length = 0;
gdjs.level1Code.GDRPG_9595Urban_959532x33Objects1.length = 0;
gdjs.level1Code.GDRPG_9595Urban_959532x33Objects2.length = 0;
gdjs.level1Code.GDBuilding_9595RedObjects1.length = 0;
gdjs.level1Code.GDBuilding_9595RedObjects2.length = 0;
gdjs.level1Code.GDBuilding_9595OrangeObjects1.length = 0;
gdjs.level1Code.GDBuilding_9595OrangeObjects2.length = 0;
gdjs.level1Code.GDCanObjects1.length = 0;
gdjs.level1Code.GDCanObjects2.length = 0;
gdjs.level1Code.GDNewSpriteObjects1.length = 0;
gdjs.level1Code.GDNewSpriteObjects2.length = 0;
gdjs.level1Code.GDTree_9595OrangeObjects1.length = 0;
gdjs.level1Code.GDTree_9595OrangeObjects2.length = 0;
gdjs.level1Code.GDStallObjects1.length = 0;
gdjs.level1Code.GDStallObjects2.length = 0;
gdjs.level1Code.GDTrash_9595BagObjects1.length = 0;
gdjs.level1Code.GDTrash_9595BagObjects2.length = 0;
gdjs.level1Code.GDShelfObjects1.length = 0;
gdjs.level1Code.GDShelfObjects2.length = 0;


return;

}

gdjs['level1Code'] = gdjs.level1Code;
