import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MapView from '../components/MapView';
import { ExternalLink } from 'lucide-react';

export default function TelegramMap() {
    const [searchParams] = useSearchParams();
    const [center, setCenter] = useState<[number, number]>([20.5937, 78.9629]);
    const [zoom, setZoom] = useState(5);
    const [markerPosition, setMarkerPosition] = useState<[number, number] | undefined>();
    const [locationName, setLocationName] = useState('');

    useEffect(() => {
        const lat = searchParams.get('lat');
        const lng = searchParams.get('lng');
        const zoomParam = searchParams.get('zoom');
        const name = searchParams.get('name');

        if (lat && lng) {
            const latNum = parseFloat(lat);
            const lngNum = parseFloat(lng);

            if (!isNaN(latNum) && !isNaN(lngNum)) {
                const position: [number, number] = [latNum, lngNum];
                setCenter(position);
                setMarkerPosition(position);

                if (zoomParam) {
                    const zoomNum = parseInt(zoomParam, 10);
                    if (!isNaN(zoomNum)) {
                        setZoom(zoomNum);
                    }
                } else {
                    setZoom(13);
                }
            }
        }

        if (name) {
            setLocationName(decodeURIComponent(name));
        }
    }, [searchParams]);

    const handleOpenGoogleMaps = () => {
        if (markerPosition) {
            const [lat, lng] = markerPosition;
            const query = locationName ? encodeURIComponent(locationName) : `${lat},${lng}`;
            window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
        }
    };

    return (
        <div className="relative w-full h-screen overflow-hidden bg-gray-100">
            <MapView
                center={center}
                zoom={zoom}
                markerPosition={markerPosition}
                locationName={locationName}
            />

            {markerPosition && (
                <div className="absolute bottom-6 left-4 right-4 z-[1000]">
                    <button
                        onClick={handleOpenGoogleMaps}
                        className="w-full bg-blue-600 text-white py-3 px-4 rounded-xl font-semibold shadow-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
                    >
                        <ExternalLink className="w-5 h-5" />
                        Open in Google Maps
                    </button>
                </div>
            )}
        </div>
    );
}
