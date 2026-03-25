export type ReproImage = {
  id: string
  thumbnailUrl: string
  thumbhash: string
}

const baseImages: ReproImage[] = [
  {
    id: '1',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/28448/e02d3154-aae8-44f9-aaa0-6821b482087d_thumbnail.jpg',
    thumbhash: 'n/cJFwT1RXishodbeNmGeHmLWvgYto8C'
  },
  {
    id: '2',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/138697/26a5b89a-42fa-4500-9c1d-70049e9d4c93_thumbnail.jpg',
    thumbhash: 'WBgODwKwpGmJiHd2iZd3iIeJSPk3WF8A'
  },
  {
    id: '3',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/167850/9a6601c4-5558-49e2-a05c-ad80ca588ba6_thumbnail.jpg',
    thumbhash: '9vcJDQDnaIh3+Ch3l3OKiOd3X7z3'
  },
  {
    id: '4',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/180004/a1c6d18a-5412-4ba0-b83b-f4ea6ee2eef9_thumbnail.jpg',
    thumbhash: 'NwgKDQDod3iH9yd4iHWJZxh3cIEI'
  },
  {
    id: '5',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/191394/02d4b246-20fd-4193-be12-da50baa207cd_thumbnail.jpg',
    thumbhash: 'oUkKDAL6xGzXRoOJd0fHKG9wIA=='
  },
  {
    id: '6',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/192465/5cc4e17d-185d-4458-b959-7d362a892e8f_thumbnail.jpg',
    thumbhash: 'ZDkKDALPdnm4ZZFpd1fOh7999w=='
  },
  {
    id: '7',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/224913/5d3038e7-cea7-4f84-a5ae-9b2fd6d06a05_thumbnail.jpg',
    thumbhash: 'eAgGFgLzmJiIiEeYeHl3dnlnCIqKwMg='
  },
  {
    id: '8',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/255707/52686191-2596-45d9-83f0-495aa255de1e_thumbnail.jpg',
    thumbhash: '6wcaDwDXmIh5iIiPdWZ4h2eHdl73SWAC'
  },
  {
    id: '9',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/263556/0e3a3404-fb48-4438-9639-f2c3484c2275_thumbnail.jpg',
    thumbhash: '6BgKFALthWj4RpBayEf3eG+e9g=='
  },
  {
    id: '10',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/264368/61b416cf-238d-4b91-9f74-55abfbb9d520_thumbnail.jpg',
    thumbhash: 'pDkKFALPRXpHWVZrd2cJY4QwVQ=='
  },
  {
    id: '11',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/289583/51f38d48-ad6e-4403-8f3c-4b831ffd37ca_thumbnail.jpg',
    thumbhash: 'KikKDALuiHjIR4CJpjfiay+t9w=='
  },
  {
    id: '12',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/290974/60ae6445-d0b0-422d-9683-e8956724f693_thumbnail.jpg',
    thumbhash: 'JykKDADth3j4NpNJiGdTPwjc8w=='
  },
  {
    id: '13',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/326745/0bd8cb11-e4cc-41de-b2c2-39284ce8ba0e_thumbnail.jpg',
    thumbhash: '2jgWHAaWR3f3d3WIeHfbj7r8mA=='
  },
  {
    id: '14',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/347064/dc2e3fb1-cb28-4fee-a9fc-c2506c0af55a_thumbnail.jpg',
    thumbhash: 'pigKDQD6M4unhoVJt3p0evcse6vQ'
  },
  {
    id: '15',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/347085/5506e3b6-a594-4d0d-9a0f-b3f162c6e957_thumbnail.jpg',
    thumbhash: 'JwgGBwCHDKt/gnqDaSnId1iW2AXoCoQP'
  },
  {
    id: '16',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/351972/91e20964-29b5-4cf4-aa1f-f37be2bc0c20_thumbnail.jpg',
    thumbhash: 'pxgKDQKPp3mmVaamWZaWh1JfafNV'
  },
  {
    id: '17',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/352801/03c1b3ed-c5ce-4280-bc9c-d449447f55d9_thumbnail.jpg',
    thumbhash: 'YCgKDQIqma+m+FiJd3a2h8A+Bdxz'
  },
  {
    id: '18',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/355434/2c1ced9e-9de4-471f-8eae-a6ae0a4d1952_thumbnail.jpg',
    thumbhash: 'MvgJBQC3qI95x2inZ3h3l6iAsgoo'
  },
  {
    id: '19',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/364225/fa42ae5f-8628-4247-a2d9-5d6694e88d27_thumbnail.jpg',
    thumbhash: '3vcRBQKQeW2HKHh3h4h4eLBZB6pD'
  },
  {
    id: '20',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/374622/aff47cb1-09b5-4f4e-ab39-657469cbf5b4_thumbnail.jpg',
    thumbhash: 'qAgGDQL7fW50x1lVqXqVd/SteZ9p'
  },
  {
    id: '21',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/374643/6a21dfd4-64cd-43e8-8829-cbe7bcb8eb9d_thumbnail.jpg',
    thumbhash: 'ZQgGDQJQWhPnlKapm1t4nI+H+CR4'
  },
  {
    id: '22',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/376766/9a699838-d264-4d92-b6a2-112709ac1fa8_thumbnail.jpg',
    thumbhash: 'GzkKFQSX+HR4l4hYl2undjePe/S4'
  },
  {
    id: '23',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/378002/5773bb82-7a2a-419b-b577-35b9e5f5ffa8_thumbnail.jpg',
    thumbhash: 'ZhgODwT4Rnh8h3iKhZh3iHd4mNcGBnsC'
  },
  {
    id: '24',
    thumbnailUrl:
      'https://assets.preloved.co.id/products/385288/5b4ad29e-97f3-4240-a2ae-346026bfa80f_thumbnail.jpg',
    thumbhash: '6xgGBALviHnoRZE6qEeQSg2N5Q=='
  }
]

export const images: ReproImage[] = Array.from({ length: 5 }, (_, batchIndex) =>
  baseImages.map(image => ({
    ...image,
    id: `${batchIndex + 1}-${image.id}`
  }))
).flat()
