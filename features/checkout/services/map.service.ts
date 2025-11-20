class MapService {
    getOpenStreetMapStyle() {
        return {
            version: 8,
            sources: {
                osm: {
                    type: 'raster' as const,
                    tiles: ['https://a.tile.openstreetmap.org/{z}/{x}/{y}.png'],
                    tileSize: 256,
                    attribution: '&copy; OpenStreetMap Contributors',
                },
            },
            layers: [
                {
                    id: 'osm',
                    type: 'raster' as const,
                    source: 'osm',
                },
            ],
        };
    }
}

export const mapService = new MapService();
