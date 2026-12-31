import { useEffect, useRef, useState } from "react";
import { Camera } from "lucide-react";

function CameraCapture({ onCapture, onCancel })
{
    const videoRef = useRef(null)
    const [error, setError] = useState(null)
    const [ready, setReady] = useState(false)

    useEffect(() => {
        let stream = null
        let cancelled = false

        async function start()
        {
            if (!navigator.mediaDevices?.getUserMedia) {
                setError('Camera is not available here. It needs HTTPS or localhost.')
                return
            }
            try {
                const s = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment' },
                    audio: false,
                })
                // The component may have closed while we waited for permission
                if (cancelled) {
                    s.getTracks().forEach((track) => track.stop())
                    return
                }
                stream = s
                videoRef.current.srcObject = s
            } catch (err) {
                if (err.name === 'NotAllowedError') setError('Camera permission was blocked. Allow it in the address bar and try again.')
                else if (err.name === 'NotFoundError') setError('No camera was found on this device.')
                else if (err.name === 'NotReadableError') setError('The camera is being used by another app.')
                else setError('Could not start the camera.')
            }
        }
        start()

        // Cleanup: turns the camera (and its light) off when this component closes
        return () => {
            cancelled = true
            if (stream) stream.getTracks().forEach((track) => track.stop())
        }
    }, [])

    function capture()
    {
        const video = videoRef.current
        if (!video || !video.videoWidth) return
        const canvas = document.createElement('canvas')
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        canvas.getContext('2d').drawImage(video, 0, 0)
        canvas.toBlob((blob) => { if (blob) onCapture(blob) }, 'image/jpeg', 0.9)
    }

    return (
        <div className="camera">
            {error ? (
                <p className="error">{error}</p>
            ) : (
                <video
                    ref={videoRef}
                    className="camera-video"
                    autoPlay
                    playsInline
                    muted
                    onLoadedMetadata={() => setReady(true)}
                />
            )}
            <div className="modal-actions">
                <button type="button" onClick={onCancel}>Cancel</button>
                <button type="button" className="btn-primary with-icon" onClick={capture} disabled={!ready || !!error}>
                    <Camera size={18} /> Take photo
                </button>
            </div>
        </div>
    )
}

export default CameraCapture