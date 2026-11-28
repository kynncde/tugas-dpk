gdjs.judulCode = {};
gdjs.judulCode.localVariables = [];
gdjs.judulCode.idToCallbackMap = new Map();
gdjs.judulCode.GDNewSprite2Objects1= [];
gdjs.judulCode.GDNewSprite2Objects2= [];
gdjs.judulCode.GDTENTANGObjects1= [];
gdjs.judulCode.GDTENTANGObjects2= [];
gdjs.judulCode.GDMULAIObjects1= [];
gdjs.judulCode.GDMULAIObjects2= [];
gdjs.judulCode.GDRPG_9595Urban_959532x32Objects1= [];
gdjs.judulCode.GDRPG_9595Urban_959532x32Objects2= [];
gdjs.judulCode.GDRPG_9595Urban_959516x16Objects1= [];
gdjs.judulCode.GDRPG_9595Urban_959516x16Objects2= [];
gdjs.judulCode.GDRPG_9595Urban_959532x33Objects1= [];
gdjs.judulCode.GDRPG_9595Urban_959532x33Objects2= [];
gdjs.judulCode.GDBuilding_9595RedObjects1= [];
gdjs.judulCode.GDBuilding_9595RedObjects2= [];
gdjs.judulCode.GDBuilding_9595OrangeObjects1= [];
gdjs.judulCode.GDBuilding_9595OrangeObjects2= [];
gdjs.judulCode.GDCanObjects1= [];
gdjs.judulCode.GDCanObjects2= [];
gdjs.judulCode.GDNewSpriteObjects1= [];
gdjs.judulCode.GDNewSpriteObjects2= [];
gdjs.judulCode.GDTree_9595OrangeObjects1= [];
gdjs.judulCode.GDTree_9595OrangeObjects2= [];
gdjs.judulCode.GDStallObjects1= [];
gdjs.judulCode.GDStallObjects2= [];
gdjs.judulCode.GDTrash_9595BagObjects1= [];
gdjs.judulCode.GDTrash_9595BagObjects2= [];
gdjs.judulCode.GDShelfObjects1= [];
gdjs.judulCode.GDShelfObjects2= [];


gdjs.judulCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("MULAI"), gdjs.judulCode.GDMULAIObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.judulCode.GDMULAIObjects1.length;i<l;++i) {
    if ( gdjs.judulCode.GDMULAIObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.judulCode.GDMULAIObjects1[k] = gdjs.judulCode.GDMULAIObjects1[i];
        ++k;
    }
}
gdjs.judulCode.GDMULAIObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TENTANG"), gdjs.judulCode.GDTENTANGObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.judulCode.GDTENTANGObjects1.length;i<l;++i) {
    if ( gdjs.judulCode.GDTENTANGObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.judulCode.GDTENTANGObjects1[k] = gdjs.judulCode.GDTENTANGObjects1[i];
        ++k;
    }
}
gdjs.judulCode.GDTENTANGObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "tentang", false);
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

gdjs.judulCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.judulCode.GDNewSprite2Objects1.length = 0;
gdjs.judulCode.GDNewSprite2Objects2.length = 0;
gdjs.judulCode.GDTENTANGObjects1.length = 0;
gdjs.judulCode.GDTENTANGObjects2.length = 0;
gdjs.judulCode.GDMULAIObjects1.length = 0;
gdjs.judulCode.GDMULAIObjects2.length = 0;
gdjs.judulCode.GDRPG_9595Urban_959532x32Objects1.length = 0;
gdjs.judulCode.GDRPG_9595Urban_959532x32Objects2.length = 0;
gdjs.judulCode.GDRPG_9595Urban_959516x16Objects1.length = 0;
gdjs.judulCode.GDRPG_9595Urban_959516x16Objects2.length = 0;
gdjs.judulCode.GDRPG_9595Urban_959532x33Objects1.length = 0;
gdjs.judulCode.GDRPG_9595Urban_959532x33Objects2.length = 0;
gdjs.judulCode.GDBuilding_9595RedObjects1.length = 0;
gdjs.judulCode.GDBuilding_9595RedObjects2.length = 0;
gdjs.judulCode.GDBuilding_9595OrangeObjects1.length = 0;
gdjs.judulCode.GDBuilding_9595OrangeObjects2.length = 0;
gdjs.judulCode.GDCanObjects1.length = 0;
gdjs.judulCode.GDCanObjects2.length = 0;
gdjs.judulCode.GDNewSpriteObjects1.length = 0;
gdjs.judulCode.GDNewSpriteObjects2.length = 0;
gdjs.judulCode.GDTree_9595OrangeObjects1.length = 0;
gdjs.judulCode.GDTree_9595OrangeObjects2.length = 0;
gdjs.judulCode.GDStallObjects1.length = 0;
gdjs.judulCode.GDStallObjects2.length = 0;
gdjs.judulCode.GDTrash_9595BagObjects1.length = 0;
gdjs.judulCode.GDTrash_9595BagObjects2.length = 0;
gdjs.judulCode.GDShelfObjects1.length = 0;
gdjs.judulCode.GDShelfObjects2.length = 0;

gdjs.judulCode.eventsList0(runtimeScene);
gdjs.judulCode.GDNewSprite2Objects1.length = 0;
gdjs.judulCode.GDNewSprite2Objects2.length = 0;
gdjs.judulCode.GDTENTANGObjects1.length = 0;
gdjs.judulCode.GDTENTANGObjects2.length = 0;
gdjs.judulCode.GDMULAIObjects1.length = 0;
gdjs.judulCode.GDMULAIObjects2.length = 0;
gdjs.judulCode.GDRPG_9595Urban_959532x32Objects1.length = 0;
gdjs.judulCode.GDRPG_9595Urban_959532x32Objects2.length = 0;
gdjs.judulCode.GDRPG_9595Urban_959516x16Objects1.length = 0;
gdjs.judulCode.GDRPG_9595Urban_959516x16Objects2.length = 0;
gdjs.judulCode.GDRPG_9595Urban_959532x33Objects1.length = 0;
gdjs.judulCode.GDRPG_9595Urban_959532x33Objects2.length = 0;
gdjs.judulCode.GDBuilding_9595RedObjects1.length = 0;
gdjs.judulCode.GDBuilding_9595RedObjects2.length = 0;
gdjs.judulCode.GDBuilding_9595OrangeObjects1.length = 0;
gdjs.judulCode.GDBuilding_9595OrangeObjects2.length = 0;
gdjs.judulCode.GDCanObjects1.length = 0;
gdjs.judulCode.GDCanObjects2.length = 0;
gdjs.judulCode.GDNewSpriteObjects1.length = 0;
gdjs.judulCode.GDNewSpriteObjects2.length = 0;
gdjs.judulCode.GDTree_9595OrangeObjects1.length = 0;
gdjs.judulCode.GDTree_9595OrangeObjects2.length = 0;
gdjs.judulCode.GDStallObjects1.length = 0;
gdjs.judulCode.GDStallObjects2.length = 0;
gdjs.judulCode.GDTrash_9595BagObjects1.length = 0;
gdjs.judulCode.GDTrash_9595BagObjects2.length = 0;
gdjs.judulCode.GDShelfObjects1.length = 0;
gdjs.judulCode.GDShelfObjects2.length = 0;


return;

}

gdjs['judulCode'] = gdjs.judulCode;
