import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: '#0D1B2A',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Gold hexagon shape */}
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <polygon
            points="11,1 20,6 20,16 11,21 2,16 2,6"
            fill="#B8922A"
          />
          <polygon
            points="11,5 16,8 16,14 11,17 6,14 6,8"
            fill="#0D1B2A"
          />
          <polygon
            points="11,8 14,10 14,13 11,15 8,13 8,10"
            fill="#F5A623"
          />
        </svg>
      </div>
    ),
    { ...size }
  )
}