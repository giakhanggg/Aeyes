const express = require('express');
const path = require('path');
const { createServer } = require('http');
const { Server } = require('socket.io');
const ort = require('onnxruntime-node');

classes_map = ["Normal","Diabetic Retinopathy","Glaucoma","Cataract"]

const port = process.env.PORT || 3000;

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

const InferenceSession = ort.InferenceSession;
let sess = null;

async function loadModel(){
	sess = await InferenceSession.create('./model/ResNet50-fc2048-2048-512-1_v1.onnx');
	console.log("model is loaded!")
} 
loadModel();


app.use(express.json({limit: '5mb'}));

// Creating get request simple route
app.use(express.static(path.join(__dirname,"..","client")));
app.use(express.static(path.join(__dirname,"..","public")));

app.post('/predict', async (req, res) => {
	const data = await req.body.data;
	const input = await new ort.Tensor(new Float32Array(data), [1,3,224,224]);

	const feeds = {
		"input.1": input
	};

	const outputMap = await sess.run(feeds);
	// console.log(outputMap);
	const prediction_values = outputMap[503].data;

	const maxPrediction_value = await Math.max(...prediction_values);

	prediction = await classes_map[prediction_values.indexOf(maxPrediction_value)];
	
	console.log(prediction);
	
	res.send(JSON.stringify({'prediction':prediction,'data':prediction_values}));
});

httpServer.listen(port, () => {
	console.log('server is running at', httpServer.address().port);
});