import { test, expect } from '../../fixtures/common-fixtures';
import apiPathData from '../../data/api-path-data.json';
import restfulBookerData from '../../data/restful-booker-api-module-data.json';
import {
  createBooking,
  getAuthToken,
} from '../../utils/RestfulBookerUtils';

test(
  '[Restful-Booker > Booking] Verify that the user can fetch all booking IDs using GET /booking',
  {
    tag: ['@API', '@UAT'],
    annotation: {
      type: 'Test Case Link',
      description:
        'https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-GetBookings',
    },
  },
  async ({ request }) => {
    const response = await request.get(apiPathData.booking_path);
    expect(response.status()).toBe(200);
    const bookingIds = await response.json();

    expect(Array.isArray(bookingIds)).toBe(true);
    expect(bookingIds.length).toBeGreaterThan(0);
  },
);

test(
  '[Restful-Booker > Booking] Verify that the user can fetch a specific booking using GET /booking/{id}',
  {
    tag: ['@API', '@UAT'],
  },
  async ({ request }) => {
    const bookingId = await createBooking(request);

    const response = await request.get(
      `${apiPathData.booking_path}/${bookingId}`,
    );

    expect(response.status()).toBe(200);

    const bookingDetails = await response.json();

    expect(bookingDetails).toMatchObject(
      restfulBookerData.create_booking,
    );
  },
);

test(
  '[Restful-Booker > Booking] Verify that the user can create a new booking using POST /booking',
  {
    tag: ['@API', '@UAT'],
    annotation: {
      type: 'Test Case Link',
      description:
        'https://restful-booker.herokuapp.com/apidoc/index.html#api-Booking-CreateBooking',
    },
  },
  async ({ request }) => {
    const response = await request.post(apiPathData.booking_path, {
      data: restfulBookerData.create_booking,
    });
const createdBooking = await response.json();
expect(response.status()).toBe(200);
expect(createdBooking).toHaveProperty('bookingid');
expect(createdBooking.booking).toMatchObject(restfulBookerData.create_booking);
  },
);

test(
  '[Restful-Booker > Booking] Verify that the user can update an existing booking using PUT /booking/{id}',
  {
    tag: ['@API', '@UAT'],
  },
  async ({ request }) => {
    const bookingId = await createBooking(request);
    const token = await getAuthToken(request);

    const response = await request.put(
      `${apiPathData.booking_path}/${bookingId}`,
      {
        data: restfulBookerData.update_booking,
        headers: {
          Cookie: `token=${token}`,
        },
      },
    );

    expect(response.status()).toBe(200);

    const updatedBooking = await response.json();

    expect(updatedBooking).toMatchObject(
      restfulBookerData.update_booking,
    );
  },
);

test(
  '[Restful-Booker > Booking] Verify that user is able to partially update an existing booking using PATCH /booking/{id}',
  {
    tag: ['@API', '@UAT'],
  },
  async ({ request }) => {
    const bookingId = await createBooking(request);
    const token = await getAuthToken(request);

    const response = await request.patch(
      `${apiPathData.booking_path}/${bookingId}`,
      {
        data: restfulBookerData.partial_update_booking,
        headers: {
          Cookie: `token=${token}`,
        },
      },
    );

    expect(response.status()).toBe(200);

    const updatedBooking = await response.json();

    expect(updatedBooking).toMatchObject(
      restfulBookerData.partial_update_booking,
    );
  },
);

test(
  '[Restful-Booker > Booking] Verify that the user can delete an existing booking using DELETE /booking/{id}',
  {
    tag: ['@API', '@UAT'],
  },
  async ({ request }) => {
    const bookingId = await createBooking(request);
    const token = await getAuthToken(request);

    const response = await request.delete(
      `${apiPathData.booking_path}/${bookingId}`,
      {
        headers: {
          Cookie: `token=${token}`,
        },
      },
    );

    expect(response.status()).toBe(201);

    const getBookingResponse = await request.get(
      `${apiPathData.booking_path}/${bookingId}`,
    );

    expect(getBookingResponse.status()).toBe(404);
  },
);    