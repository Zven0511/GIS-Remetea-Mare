ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3844").setExtent([212009.981331, 480688.470573, 227561.498797, 490471.525534]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_LimiteIntravilan_1 = new ol.format.GeoJSON();
var features_LimiteIntravilan_1 = format_LimiteIntravilan_1.readFeatures(json_LimiteIntravilan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_LimiteIntravilan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteIntravilan_1.addFeatures(features_LimiteIntravilan_1);
var lyr_LimiteIntravilan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteIntravilan_1, 
                style: style_LimiteIntravilan_1,
                popuplayertitle: 'Limite Intravilan',
                interactive: true,
                title: '<img src="styles/legend/LimiteIntravilan_1.png" /> Limite Intravilan'
            });
var format_TerenuriActiveETERRA_2 = new ol.format.GeoJSON();
var features_TerenuriActiveETERRA_2 = format_TerenuriActiveETERRA_2.readFeatures(json_TerenuriActiveETERRA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_TerenuriActiveETERRA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TerenuriActiveETERRA_2.addFeatures(features_TerenuriActiveETERRA_2);
var lyr_TerenuriActiveETERRA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TerenuriActiveETERRA_2, 
                style: style_TerenuriActiveETERRA_2,
                popuplayertitle: 'Terenuri Active ETERRA',
                interactive: true,
                title: '<img src="styles/legend/TerenuriActiveETERRA_2.png" /> Terenuri Active ETERRA'
            });
var format_ConstructiiActiveETERRA_3 = new ol.format.GeoJSON();
var features_ConstructiiActiveETERRA_3 = format_ConstructiiActiveETERRA_3.readFeatures(json_ConstructiiActiveETERRA_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_ConstructiiActiveETERRA_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ConstructiiActiveETERRA_3.addFeatures(features_ConstructiiActiveETERRA_3);
var lyr_ConstructiiActiveETERRA_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ConstructiiActiveETERRA_3, 
                style: style_ConstructiiActiveETERRA_3,
                popuplayertitle: 'Constructii Active ETERRA',
                interactive: true,
                title: '<img src="styles/legend/ConstructiiActiveETERRA_3.png" /> Constructii Active ETERRA'
            });
var format_SVCimitir_4 = new ol.format.GeoJSON();
var features_SVCimitir_4 = format_SVCimitir_4.readFeatures(json_SVCimitir_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVCimitir_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVCimitir_4.addFeatures(features_SVCimitir_4);
var lyr_SVCimitir_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVCimitir_4, 
                style: style_SVCimitir_4,
                popuplayertitle: 'SV-Cimitir',
                interactive: true,
                title: '<img src="styles/legend/SVCimitir_4.png" /> SV-Cimitir'
            });
var format_SVZoneVerziSpecializate_5 = new ol.format.GeoJSON();
var features_SVZoneVerziSpecializate_5 = format_SVZoneVerziSpecializate_5.readFeatures(json_SVZoneVerziSpecializate_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVZoneVerziSpecializate_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVZoneVerziSpecializate_5.addFeatures(features_SVZoneVerziSpecializate_5);
var lyr_SVZoneVerziSpecializate_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVZoneVerziSpecializate_5, 
                style: style_SVZoneVerziSpecializate_5,
                popuplayertitle: 'SV-Zone Verzi Specializate',
                interactive: true,
                title: '<img src="styles/legend/SVZoneVerziSpecializate_5.png" /> SV-Zone Verzi Specializate'
            });
var format_SVParcurisiGradini_6 = new ol.format.GeoJSON();
var features_SVParcurisiGradini_6 = format_SVParcurisiGradini_6.readFeatures(json_SVParcurisiGradini_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVParcurisiGradini_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVParcurisiGradini_6.addFeatures(features_SVParcurisiGradini_6);
var lyr_SVParcurisiGradini_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVParcurisiGradini_6, 
                style: style_SVParcurisiGradini_6,
                popuplayertitle: 'SV-Parcuri si Gradini',
                interactive: true,
                title: '<img src="styles/legend/SVParcurisiGradini_6.png" /> SV-Parcuri si Gradini'
            });
var format_SVDAliniamentInfrastructura_7 = new ol.format.GeoJSON();
var features_SVDAliniamentInfrastructura_7 = format_SVDAliniamentInfrastructura_7.readFeatures(json_SVDAliniamentInfrastructura_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVDAliniamentInfrastructura_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVDAliniamentInfrastructura_7.addFeatures(features_SVDAliniamentInfrastructura_7);
var lyr_SVDAliniamentInfrastructura_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVDAliniamentInfrastructura_7, 
                style: style_SVDAliniamentInfrastructura_7,
                popuplayertitle: 'SVD-Aliniament Infrastructura',
                interactive: true,
                title: '<img src="styles/legend/SVDAliniamentInfrastructura_7.png" /> SVD-Aliniament Infrastructura'
            });
var format_SVAliniamentInfrastructura_8 = new ol.format.GeoJSON();
var features_SVAliniamentInfrastructura_8 = format_SVAliniamentInfrastructura_8.readFeatures(json_SVAliniamentInfrastructura_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVAliniamentInfrastructura_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVAliniamentInfrastructura_8.addFeatures(features_SVAliniamentInfrastructura_8);
var lyr_SVAliniamentInfrastructura_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVAliniamentInfrastructura_8, 
                style: style_SVAliniamentInfrastructura_8,
                popuplayertitle: 'SV-Aliniament Infrastructura',
                interactive: true,
                title: '<img src="styles/legend/SVAliniamentInfrastructura_8.png" /> SV-Aliniament Infrastructura'
            });
var format_CopaciIanova_9 = new ol.format.GeoJSON();
var features_CopaciIanova_9 = format_CopaciIanova_9.readFeatures(json_CopaciIanova_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_CopaciIanova_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CopaciIanova_9.addFeatures(features_CopaciIanova_9);
var lyr_CopaciIanova_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CopaciIanova_9, 
                style: style_CopaciIanova_9,
                popuplayertitle: 'Copaci Ianova',
                interactive: true,
                title: '<img src="styles/legend/CopaciIanova_9.png" /> Copaci Ianova'
            });
var format_CopaciRemeteaMare_10 = new ol.format.GeoJSON();
var features_CopaciRemeteaMare_10 = format_CopaciRemeteaMare_10.readFeatures(json_CopaciRemeteaMare_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_CopaciRemeteaMare_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CopaciRemeteaMare_10.addFeatures(features_CopaciRemeteaMare_10);
var lyr_CopaciRemeteaMare_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CopaciRemeteaMare_10, 
                style: style_CopaciRemeteaMare_10,
                popuplayertitle: 'Copaci Remetea Mare',
                interactive: true,
                title: '<img src="styles/legend/CopaciRemeteaMare_10.png" /> Copaci Remetea Mare'
            });

lyr_OSMStandard_0.setVisible(true);lyr_LimiteIntravilan_1.setVisible(false);lyr_TerenuriActiveETERRA_2.setVisible(true);lyr_ConstructiiActiveETERRA_3.setVisible(true);lyr_SVCimitir_4.setVisible(true);lyr_SVZoneVerziSpecializate_5.setVisible(true);lyr_SVParcurisiGradini_6.setVisible(true);lyr_SVDAliniamentInfrastructura_7.setVisible(true);lyr_SVAliniamentInfrastructura_8.setVisible(true);lyr_CopaciIanova_9.setVisible(true);lyr_CopaciRemeteaMare_10.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_LimiteIntravilan_1,lyr_TerenuriActiveETERRA_2,lyr_ConstructiiActiveETERRA_3,lyr_SVCimitir_4,lyr_SVZoneVerziSpecializate_5,lyr_SVParcurisiGradini_6,lyr_SVDAliniamentInfrastructura_7,lyr_SVAliniamentInfrastructura_8,lyr_CopaciIanova_9,lyr_CopaciRemeteaMare_10];
lyr_LimiteIntravilan_1.set('fieldAliases', {'fid': 'fid', });
lyr_TerenuriActiveETERRA_2.set('fieldAliases', {'fid': 'fid', 'Nr. CF': 'Nr. CF', });
lyr_ConstructiiActiveETERRA_3.set('fieldAliases', {'fid': 'fid', 'ID Ctii': 'ID Ctii', });
lyr_SVCimitir_4.set('fieldAliases', {'fid': 'fid', 'Suprafata': 'Suprafata', });
lyr_SVZoneVerziSpecializate_5.set('fieldAliases', {'fid': 'fid', 'Suprafata': 'Suprafata', });
lyr_SVParcurisiGradini_6.set('fieldAliases', {'fid': 'fid', 'Suprafata': 'Suprafata', });
lyr_SVDAliniamentInfrastructura_7.set('fieldAliases', {'fid': 'fid', 'Suprafata': 'Suprafata', });
lyr_SVAliniamentInfrastructura_8.set('fieldAliases', {'fid': 'fid', 'Suprafata': 'Suprafata', });
lyr_CopaciIanova_9.set('fieldAliases', {'Nr. ID': 'Nr. ID', 'Specie': 'Specie', 'Diam. [cm]': 'Diam. [cm]', 'Inaltim[m]': 'Inaltim[m]', 'Stare': 'Stare', 'X [m]': 'X [m]', 'Y [m]': 'Y [m]', 'Z [m]': 'Z [m]', });
lyr_CopaciRemeteaMare_10.set('fieldAliases', {'Nr. ID': 'Nr. ID', 'Specie': 'Specie', 'Diam. [cm]': 'Diam. [cm]', 'Inaltim[m]': 'Inaltim[m]', 'Stare': 'Stare', 'X [m]': 'X [m]', 'Y [m]': 'Y [m]', 'Z [m]': 'Z [m]', });
lyr_LimiteIntravilan_1.set('fieldImages', {'fid': 'TextEdit', });
lyr_TerenuriActiveETERRA_2.set('fieldImages', {'fid': 'TextEdit', 'Nr. CF': 'TextEdit', });
lyr_ConstructiiActiveETERRA_3.set('fieldImages', {'fid': 'TextEdit', 'ID Ctii': 'TextEdit', });
lyr_SVCimitir_4.set('fieldImages', {'fid': 'TextEdit', 'Suprafata': 'TextEdit', });
lyr_SVZoneVerziSpecializate_5.set('fieldImages', {'fid': 'TextEdit', 'Suprafata': 'TextEdit', });
lyr_SVParcurisiGradini_6.set('fieldImages', {'fid': 'TextEdit', 'Suprafata': 'TextEdit', });
lyr_SVDAliniamentInfrastructura_7.set('fieldImages', {'fid': 'TextEdit', 'Suprafata': 'TextEdit', });
lyr_SVAliniamentInfrastructura_8.set('fieldImages', {'fid': 'TextEdit', 'Suprafata': 'TextEdit', });
lyr_CopaciIanova_9.set('fieldImages', {'Nr. ID': 'TextEdit', 'Specie': 'TextEdit', 'Diam. [cm]': 'TextEdit', 'Inaltim[m]': 'TextEdit', 'Stare': 'TextEdit', 'X [m]': 'TextEdit', 'Y [m]': 'TextEdit', 'Z [m]': 'TextEdit', });
lyr_CopaciRemeteaMare_10.set('fieldImages', {'Nr. ID': 'TextEdit', 'Specie': 'TextEdit', 'Diam. [cm]': 'TextEdit', 'Inaltim[m]': 'TextEdit', 'Stare': 'TextEdit', 'X [m]': 'TextEdit', 'Y [m]': 'TextEdit', 'Z [m]': 'TextEdit', });
lyr_LimiteIntravilan_1.set('fieldLabels', {'fid': 'inline label - visible with data', });
lyr_TerenuriActiveETERRA_2.set('fieldLabels', {'fid': 'inline label - visible with data', 'Nr. CF': 'inline label - visible with data', });
lyr_ConstructiiActiveETERRA_3.set('fieldLabels', {'fid': 'inline label - visible with data', 'ID Ctii': 'inline label - visible with data', });
lyr_SVCimitir_4.set('fieldLabels', {'fid': 'inline label - visible with data', 'Suprafata': 'inline label - visible with data', });
lyr_SVZoneVerziSpecializate_5.set('fieldLabels', {'fid': 'inline label - visible with data', 'Suprafata': 'inline label - visible with data', });
lyr_SVParcurisiGradini_6.set('fieldLabels', {'fid': 'inline label - visible with data', 'Suprafata': 'inline label - visible with data', });
lyr_SVDAliniamentInfrastructura_7.set('fieldLabels', {'fid': 'inline label - visible with data', 'Suprafata': 'inline label - visible with data', });
lyr_SVAliniamentInfrastructura_8.set('fieldLabels', {'fid': 'inline label - visible with data', 'Suprafata': 'inline label - visible with data', });
lyr_CopaciIanova_9.set('fieldLabels', {'Nr. ID': 'inline label - visible with data', 'Specie': 'inline label - visible with data', 'Diam. [cm]': 'inline label - visible with data', 'Inaltim[m]': 'inline label - visible with data', 'Stare': 'inline label - visible with data', 'X [m]': 'inline label - visible with data', 'Y [m]': 'inline label - visible with data', 'Z [m]': 'inline label - visible with data', });
lyr_CopaciRemeteaMare_10.set('fieldLabels', {'Nr. ID': 'inline label - visible with data', 'Specie': 'inline label - visible with data', 'Diam. [cm]': 'inline label - visible with data', 'Inaltim[m]': 'inline label - visible with data', 'Stare': 'inline label - visible with data', 'X [m]': 'inline label - visible with data', 'Y [m]': 'inline label - visible with data', 'Z [m]': 'inline label - visible with data', });
lyr_CopaciRemeteaMare_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});