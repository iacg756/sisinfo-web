class MapService {
    getLightStyle() {
        return {
            version: 8,
            sources: {
                'carto-light': {
                    type: 'raster' as const,
                    tiles: ['https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'],
                    tileSize: 256,
                    attribution: '&copy; OpenStreetMap, &copy; CARTO',
                },
            },
            layers: [
                {
                    id: 'carto-light-layer',
                    type: 'raster' as const,
                    source: 'carto-light',
                },
            ],
        };
    }

    getDarkStyle() {
        return {
            version: 8,
            sources: {
                'carto-dark': {
                    type: 'raster' as const,
                    tiles: ['https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'],
                    tileSize: 256,
                    attribution: '&copy; OpenStreetMap, &copy; CARTO',
                },
            },
            layers: [
                {
                    id: 'carto-dark-layer',
                    type: 'raster' as const,
                    source: 'carto-dark',
                },
            ],
        };
    }
}

export const mapService = new MapService();
