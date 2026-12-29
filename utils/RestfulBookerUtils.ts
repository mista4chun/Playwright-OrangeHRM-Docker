import { APIRequestContext, expect } from '@playwright/test';
import apiPathData from '../data/api-path-data.json';
import restfulBookerData from '../data/restful-booker-api-module-data.json';

export async function createBooking(request: APIRequestContext) {
  const response = await request.post(apiPathData.booking_path, {
    data: restfulBookerData.create_booking,
  });

  expect(response.status()).toBe(200);

  const booking = await response.json();

  expect(booking).toHaveProperty('bookingid');

  return booking.bookingid as number;
}

export async function getAuthToken(request: APIRequestContext) {
  const response = await request.post('/auth', {
    data: {
      username: process.env.RB_USERNAME,
      password: process.env.RB_PASSWORD,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body).toHaveProperty('token');

  return body.token as string;
}