import { notFound } from 'next/navigation'
import data from '../../../data/restaurants.json'
import Restaurants from '../Restaurant'

export default async function RestaurantPage({ params }) {
  const { slug } = await params
  const restaurant = data.restaurants.find((item) => item.slug === slug)

  if (!restaurant) {
    notFound()
  }

  return <Restaurants restaurant={restaurant} />
}
