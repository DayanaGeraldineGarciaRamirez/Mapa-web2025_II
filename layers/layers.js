var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_T3_DGGRDepartamento_1 = new ol.format.GeoJSON();
var features_T3_DGGRDepartamento_1 = format_T3_DGGRDepartamento_1.readFeatures(json_T3_DGGRDepartamento_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_T3_DGGRDepartamento_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_T3_DGGRDepartamento_1.addFeatures(features_T3_DGGRDepartamento_1);
var lyr_T3_DGGRDepartamento_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_T3_DGGRDepartamento_1, 
                style: style_T3_DGGRDepartamento_1,
                popuplayertitle: 'T3_DGGR-Departamento',
                interactive: true,
                title: '<img src="styles/legend/T3_DGGRDepartamento_1.png" /> T3_DGGR-Departamento'
            });
var format_T3_DGGRprovincias_2 = new ol.format.GeoJSON();
var features_T3_DGGRprovincias_2 = format_T3_DGGRprovincias_2.readFeatures(json_T3_DGGRprovincias_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_T3_DGGRprovincias_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_T3_DGGRprovincias_2.addFeatures(features_T3_DGGRprovincias_2);
var lyr_T3_DGGRprovincias_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_T3_DGGRprovincias_2, 
                style: style_T3_DGGRprovincias_2,
                popuplayertitle: 'T3_DGGR-provincias ',
                interactive: true,
                title: '<img src="styles/legend/T3_DGGRprovincias_2.png" /> T3_DGGR-provincias '
            });
var format_T3_DGGRRios_QuebradasHuancavelica_3 = new ol.format.GeoJSON();
var features_T3_DGGRRios_QuebradasHuancavelica_3 = format_T3_DGGRRios_QuebradasHuancavelica_3.readFeatures(json_T3_DGGRRios_QuebradasHuancavelica_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_T3_DGGRRios_QuebradasHuancavelica_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_T3_DGGRRios_QuebradasHuancavelica_3.addFeatures(features_T3_DGGRRios_QuebradasHuancavelica_3);
var lyr_T3_DGGRRios_QuebradasHuancavelica_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_T3_DGGRRios_QuebradasHuancavelica_3, 
                style: style_T3_DGGRRios_QuebradasHuancavelica_3,
                popuplayertitle: 'T3_DGGR — Rios_Quebradas-Huancavelica ',
                interactive: true,
                title: '<img src="styles/legend/T3_DGGRRios_QuebradasHuancavelica_3.png" /> T3_DGGR — Rios_Quebradas-Huancavelica '
            });
var format_T3_DGGRRVDHuancavelica_4 = new ol.format.GeoJSON();
var features_T3_DGGRRVDHuancavelica_4 = format_T3_DGGRRVDHuancavelica_4.readFeatures(json_T3_DGGRRVDHuancavelica_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_T3_DGGRRVDHuancavelica_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_T3_DGGRRVDHuancavelica_4.addFeatures(features_T3_DGGRRVDHuancavelica_4);
var lyr_T3_DGGRRVDHuancavelica_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_T3_DGGRRVDHuancavelica_4, 
                style: style_T3_DGGRRVDHuancavelica_4,
                popuplayertitle: 'T3_DGGR — RVD-Huancavelica ',
                interactive: true,
                title: '<img src="styles/legend/T3_DGGRRVDHuancavelica_4.png" /> T3_DGGR — RVD-Huancavelica '
            });

lyr_OSMStandard_0.setVisible(true);lyr_T3_DGGRDepartamento_1.setVisible(true);lyr_T3_DGGRprovincias_2.setVisible(true);lyr_T3_DGGRRios_QuebradasHuancavelica_3.setVisible(true);lyr_T3_DGGRRVDHuancavelica_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_T3_DGGRDepartamento_1,lyr_T3_DGGRprovincias_2,lyr_T3_DGGRRios_QuebradasHuancavelica_3,lyr_T3_DGGRRVDHuancavelica_4];
lyr_T3_DGGRDepartamento_1.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', 'video': 'video', 'wiki': 'wiki', 'imagen': 'imagen', 'Logo': 'Logo', });
lyr_T3_DGGRprovincias_2.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', });
lyr_T3_DGGRRios_QuebradasHuancavelica_3.set('fieldAliases', {'fid': 'fid', 'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_T3_DGGRRVDHuancavelica_4.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_T3_DGGRDepartamento_1.set('fieldImages', {'fid': '', 'NOMBDEP': '', 'COUNT': '', 'FIRST_IDDP': '', 'HECTARES': '', 'video': '', 'wiki': '', 'imagen': '', 'Logo': '', });
lyr_T3_DGGRprovincias_2.set('fieldImages', {'fid': '', 'COUNT': '', 'FIRST_IDPR': '', 'NOMBPROV': '', 'FIRST_NOMB': '', 'LAST_DCTO': '', 'LAST_LEY': '', 'FIRST_FECH': '', 'LAST_FECHA': '', 'MIN_SHAPE_': '', 'ha': '', });
lyr_T3_DGGRRios_QuebradasHuancavelica_3.set('fieldImages', {'fid': '', 'Rasgo_Prin': '', 'Rasgo_Secu': '', 'Nombre': '', 'Longitud': '', });
lyr_T3_DGGRRVDHuancavelica_4.set('fieldImages', {'fid': '', 'RODADURA': '', 'COD_DS11': '', 'COD_DS12': '', 'TRAY_DS12': '', 'TRAY_DS11': '', 'UBIGEO': '', 'DEP': '', 'PROV': '', 'COD_DEP': '', 'COD_PROV': '', 'LONG_KM': '', 'OBS': '', 'SENTIDO': '', 'BASE': '', 'DATA': '', 'FECHA_ACTU': '', 'FUENTE': '', 'COD_RODADU': '', 'NOMBDIST': '', 'CAPITAL': '', });
lyr_T3_DGGRDepartamento_1.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', 'video': 'no label', 'wiki': 'no label', 'imagen': 'no label', 'Logo': 'no label', });
lyr_T3_DGGRprovincias_2.set('fieldLabels', {'fid': 'no label', 'COUNT': 'no label', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'no label', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', });
lyr_T3_DGGRRios_QuebradasHuancavelica_3.set('fieldLabels', {'fid': 'no label', 'Rasgo_Prin': 'no label', 'Rasgo_Secu': 'no label', 'Nombre': 'no label', 'Longitud': 'no label', });
lyr_T3_DGGRRVDHuancavelica_4.set('fieldLabels', {'fid': 'no label', 'RODADURA': 'no label', 'COD_DS11': 'no label', 'COD_DS12': 'no label', 'TRAY_DS12': 'no label', 'TRAY_DS11': 'no label', 'UBIGEO': 'no label', 'DEP': 'no label', 'PROV': 'no label', 'COD_DEP': 'no label', 'COD_PROV': 'no label', 'LONG_KM': 'no label', 'OBS': 'no label', 'SENTIDO': 'no label', 'BASE': 'no label', 'DATA': 'no label', 'FECHA_ACTU': 'no label', 'FUENTE': 'no label', 'COD_RODADU': 'no label', 'NOMBDIST': 'no label', 'CAPITAL': 'no label', });
lyr_T3_DGGRRVDHuancavelica_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});