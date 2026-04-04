const { test, expect } = require('@playwright/test');

test.describe('API tests for Restful-booker', () => {
  
  const baseURL = 'https://restful-booker.herokuapp.com';
  
  let bookingId;
  let authToken;
  
  const bookingData = {
    firstname: "John",
    lastname: "Smith",
    totalprice: 150,
    depositpaid: true,
    bookingdates: {
      checkin: "2024-12-01",
      checkout: "2024-12-05"
    },
    additionalneeds: "Breakfast"
  };
  
  const updatedBookingData = {
    firstname: "James",
    lastname: "Brown",
    totalprice: 250,
    depositpaid: false,
    bookingdates: {
      checkin: "2024-12-10",
      checkout: "2024-12-15"
    },
    additionalneeds: "Dinner"
  };
  
  test('Create booking - POST /booking @api', async ({ request }) => {
    const response = await request.post(`${baseURL}/booking`, {
      data: bookingData,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
    
    expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    
    expect(responseBody).toHaveProperty('bookingid');
    bookingId = responseBody.bookingid;
    
    expect(responseBody.booking).toHaveProperty('firstname', bookingData.firstname);
    expect(responseBody.booking).toHaveProperty('lastname', bookingData.lastname);
    expect(responseBody.booking).toHaveProperty('totalprice', bookingData.totalprice);
    expect(responseBody.booking).toHaveProperty('depositpaid', bookingData.depositpaid);
    expect(responseBody.booking.bookingdates).toHaveProperty('checkin', bookingData.bookingdates.checkin);
    expect(responseBody.booking.bookingdates).toHaveProperty('checkout', bookingData.bookingdates.checkout);
    expect(responseBody.booking).toHaveProperty('additionalneeds', bookingData.additionalneeds);
  });
  
  test('Get booking - GET /booking/{id} @api', async ({ request }) => {
    if (!bookingId) {
      return;
    }
    
    const response = await request.get(`${baseURL}/booking/${bookingId}`);
    
    expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    
    expect(responseBody).toHaveProperty('firstname', bookingData.firstname);
    expect(responseBody).toHaveProperty('lastname', bookingData.lastname);
    expect(responseBody).toHaveProperty('totalprice', bookingData.totalprice);
    expect(responseBody).toHaveProperty('depositpaid', bookingData.depositpaid);
    expect(responseBody.bookingdates).toHaveProperty('checkin', bookingData.bookingdates.checkin);
    expect(responseBody.bookingdates).toHaveProperty('checkout', bookingData.bookingdates.checkout);
    expect(responseBody).toHaveProperty('additionalneeds', bookingData.additionalneeds);
  });
  
  test('Update booking - PUT /booking/{id} @api', async ({ request }) => {
    if (!bookingId) {
      return;
    }
    
    const authResponse = await request.post(`${baseURL}/auth`, {
      data: {
        username: "admin",
        password: "password123"
      },
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    expect(authResponse.status()).toBe(200);
    const authBody = await authResponse.json();
    authToken = authBody.token;
    
    const updateResponse = await request.put(`${baseURL}/booking/${bookingId}`, {
      data: updatedBookingData,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Cookie': `token=${authToken}`
      }
    });
    
    expect(updateResponse.status()).toBe(200);
    
    const updateBody = await updateResponse.json();
    
    expect(updateBody).toHaveProperty('firstname', updatedBookingData.firstname);
    expect(updateBody).toHaveProperty('lastname', updatedBookingData.lastname);
    expect(updateBody).toHaveProperty('totalprice', updatedBookingData.totalprice);
    expect(updateBody).toHaveProperty('depositpaid', updatedBookingData.depositpaid);
    expect(updateBody.bookingdates).toHaveProperty('checkin', updatedBookingData.bookingdates.checkin);
    expect(updateBody.bookingdates).toHaveProperty('checkout', updatedBookingData.bookingdates.checkout);
    expect(updateBody).toHaveProperty('additionalneeds', updatedBookingData.additionalneeds);
  });
  
  test('Delete booking - DELETE /booking/{id} @api', async ({ request }) => {
    if (!bookingId) {
      return;
    }
    
    if (!authToken) {
      const authResponse = await request.post(`${baseURL}/auth`, {
        data: {
          username: "admin",
          password: "password123"
        }
      });
      const authBody = await authResponse.json();
      authToken = authBody.token;
    }
    
    const deleteResponse = await request.delete(`${baseURL}/booking/${bookingId}`, {
      headers: {
        'Cookie': `token=${authToken}`
      }
    });
    
    expect(deleteResponse.status()).toBe(201);
    
    const getResponse = await request.get(`${baseURL}/booking/${bookingId}`);
    expect(getResponse.status()).toBe(404);
  });
});