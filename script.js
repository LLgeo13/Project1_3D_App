require([
  "esri/Map",
  "esri/views/SceneView",
  "esri/layers/FeatureLayer",
  "esri/layers/SceneLayer",
  "esri/widgets/Home",
  "esri/widgets/Legend",
  "esri/widgets/LayerList",
], function(Map, SceneView, FeatureLayer, SceneLayer, Home, Legend, LayerList) {

  var map = new Map({
    basemap: "hybrid",
    //this made my tram and gate layers disappear...
    //ground: "world-elevation"
  });
  
  // Make a Scene lol
  // Display 3D map
  var view = new SceneView({
    container: "viewDiv",
    map: map,
    center: [-93.55, 41.595],
    zoom: 15,
    viewingMode:"global",
    environment: {
      lighting: {
        date: new Date("September 17, 2025 12:00:00"),
        directShadowsEnabled: true,
        cameraTrackingEnabled: false
      }
    },
  });
  
  view.when(function() {
   
    // Create FeatureLayer for 3D layer
    var DMbldgsLayer = new SceneLayer({
      url: "https://services.arcgis.com/HT7H9QGiZQoRJDpJ/arcgis/rest/services/Structures_Multipatch/SceneServer",
      title: "Des Moines 3D Buildings"
    });
    
    // Define popup template to display attributes from buildings layer
    var buildingTemplate = {
      title: "Building: {Name}",
      content: [{
        type: "fields",
        fieldInfos: [{
          fieldName: "NickName",
          label: "Building Nick Name",
        }, {
          fieldName: "Purpose",
          label: "Purpose",
        }, {
          fieldName: "YearBuilt",
          label: "Year Built",
        }, {
          fieldName: "A_C",
          label: "Is the building air conditioned?",
        }, {
          fieldName: "AddtlInfo",
          label: "Additional Information",
        }]
      }]
    }; 
    
    // Create FeatureLayer for buildings
    var buildingsLayer = new FeatureLayer({
      url: "https://services2.arcgis.com/bB9Y1bGKerz1PTl5/arcgis/rest/services/Buildings_and_Structures/FeatureServer/0",
      popupTemplate: buildingTemplate,
      elevationInfo: {
        mode: "on-the-ground"
      }
    });

    // Define popup template to display attributes from tram line layer
    var tramTemplate = {
      title: "Tram Route",
      content: [{
        type: "fields",
        fieldInfos: [{
          fieldName: "Direction",
          label: "Direction",
        }, {
          fieldName: "Hours",
          label: "Hours of Operation",
        }, {
          fieldName: "AddtlInfo",
          label: "Additional Information",
        }]
      }]
    };

    // Create FeatureLayer for tram line 
    var tramLayer = new FeatureLayer({
      url: "https://services2.arcgis.com/bB9Y1bGKerz1PTl5/arcgis/rest/services/Tram_Lines_SmoothLine/FeatureServer",
      title: "Tram Line",
      popupTemplate: tramTemplate 
    });

     // Define popup template to display attributes from entrances layer
    var entrancesTemplate = {
      title: "Gate# {GateNum}",
      content: [{
        type: "fields",
        fieldInfos: [{
          fieldName: "GateType",
          label: "Gate Type",
        }, {
          fieldName: "Road",
          label: "Nearest Road",
        }, {
          fieldName: "Tix",
          label: "Can tickets for entry be purchased at this gate?",
        }, {
          fieldName: "AddtlInfo",
          label: "Additional Information",
        }]
      }]
    };

     // Create FeatureLayer for entrances
    var entrancesLayer = new FeatureLayer({
      url: "https://services2.arcgis.com/bB9Y1bGKerz1PTl5/arcgis/rest/services/Entrances/FeatureServer",
      popupTemplate: entrancesTemplate,
    });  
        
    // Add layers to map
    map.add(DMbldgsLayer);
    map.add(buildingsLayer);
    map.add(tramLayer);
    map.add(entrancesLayer);
    
    // Add Home button
    var homeBtn = new Home({
      view: view
    });
    view.ui.add(homeBtn, "top-left");
    
    // Add Legend widget to view
    var legend = new Legend({
      view: view
    });
    view.ui.add(legend, "top-right");
    
    // Add Layer LIst widget to view
    var layerList = new LayerList({
      view: view
    });
    view.ui.add(layerList, "bottom-right");
  });  
});