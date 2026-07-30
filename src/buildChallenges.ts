export type BuildChallengeData = {
  version: string
  visitors: number
  published: boolean
  tags: string[]
  rating: number
  owner: { name: string; age: number }
  colors: [string, string, string]
  onVisit: () => void
  birthYear: number
  weight: number
  age: number
}

export const buildChallengeData: BuildChallengeData = {
  version: '2.0',
  visitors: 1200,
  published: true,
  tags: ['jovi', '2026', 'berna'],
  rating: 5,
  owner: { name: 'André', age: 40 },
  colors: ['preto', 'branco', 'laranja'],
  onVisit: () => {
    console.log('registrar acesso')
  },
  birthYear: 2000,
  weight: 70,
  age: 5,
}
