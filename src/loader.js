'use strict';

import {camera, scene} from './app';

import {draggableObjects} from "./controls";
import GlbParser from "./glb/glbParser.js"
import GlbLoader from "./glb/glbLoader.js";
import utils from "./maths/Utils";

const dbUrl = './db.json';
let dbPromise = null;

function loadDb() {
    if (!dbPromise) {
        dbPromise = fetch(dbUrl).then(response => {
            if (!response.ok) {
                throw new Error(`Failed to load ${dbUrl}: ${response.status} ${response.statusText}`);
            }
            return response.json();
        });
    }
    return dbPromise;
}

export async function loadJson(name){
    const db = await loadDb();
    const key = name.toString();
    if (!(key in db)) {
        throw new Error(`Key "${key}" not found in ${dbUrl}`);
    }
    return JSON.parse(JSON.stringify(db[key]));
}


export async function saveJson(name, data){
    // Static read-only demo: persistence is intentionally disabled.
}


export async function importGlb(name){

    let path  = './models/furniture/' + name + '.glb';
    let parser = new GlbParser();
    let loader = new GlbLoader();

    let data = await fetch(path).then( response => response.arrayBuffer());

    let glb = parser.extractGlbData(data);

    return loader.load(glb);
}


export async function importModel(name, x= camera.position.x/5, y= 0.0, z= camera.position.z/5, angle= 0) {

    let model = await importGlb(name);

    model.name = name;
    model.position.set(x, y, z);
    model.rotation.rotateY(utils.degToRad(angle));

    scene.add(model);
    draggableObjects.push(model);

    return model
}










