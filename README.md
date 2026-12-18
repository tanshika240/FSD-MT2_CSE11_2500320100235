# Hotel Room Booking Management System: REST API

A REST API for managing hotel rooms, customers and room bookings.

**Tech stack:** Node.js, Express.js, MongoDB (Atlas), Mongoose, Thunder Client / Postman, GitHub

## Features

- CRUD operations for rooms and customers
- Room booking with Mongoose `ObjectId` references (Booking → Customer, Booking → Room)
- Booking validation: valid dates, room availability, guest capacity, double-booking check
- Automatic `totalAmount` calculation (nights × price per night)
- Cancel a booking
- Validation and error handling with proper HTTP status codes

## Project Structure

```
backend/
├── config/db.js
├── models/            # Room.js, Customer.js, Booking.js
├── controllers/       # roomController.js, customerController.js, bookingController.js
├── routes/            # roomRoutes.js, customerRoutes.js, bookingRoutes.js
├── server.js
├── .env               # not committed
└── package.json
```

## Setup

1. Clone the repository and open the backend folder.
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file:
   ```
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   ```
4. Start the server:
   ```
   node server.js
   ```
   The server runs at `http://localhost:3000`.

## Data Models

**Room:** `roomNumber` (unique), `roomType` (Single / Double / Deluxe), `pricePerNight`, `capacity`, `amenities` (array), `status` (Available / Maintenance), `createdAt`

**Customer:** `customerName`, `email` (unique), `phone` (10 digits), `address`, `idProofType` (Aadhaar / Passport / Driving Licence), `createdAt`

**Booking:** `customerId` (ref Customer), `roomId` (ref Room), `checkInDate`, `checkOutDate`, `numberOfGuests`, `totalAmount`, `bookingStatus` (Confirmed / Cancelled), `bookingDate`

## API Endpoints

### Rooms
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/rooms | Add a new room |
| GET | /api/rooms | Get all rooms |
| GET | /api/rooms/:id | Get room by ID |
| PUT | /api/rooms/:id | Update room details |
| DELETE | /api/rooms/:id | Delete a room |

### Customers
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/customers | Register a customer |
| GET | /api/customers | Get all customers |
| GET | /api/customers/:id | Get customer by ID |
| PUT | /api/customers/:id | Update customer details |
| DELETE | /api/customers/:id | Delete a customer |

### Bookings
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/bookings | Create a room booking |
| GET | /api/bookings | Get all bookings |
| GET | /api/bookings/:id | Get booking by ID |
| GET | /api/bookings/customer/:customerId | Get bookings of a customer |
| PUT | /api/bookings/:id/cancel | Cancel a booking |

## Sample Requests

**POST /api/rooms**
```json
{
  "roomNumber": 101,
  "roomType": "Deluxe",
  "pricePerNight": 4500,
  "capacity": 3,
  "amenities": ["WiFi", "AC", "TV"],
  "status": "Available"
}
```

**POST /api/customers**
```json
{
  "customerName": "Anshika Sharma",
  "email": "anshika@example.com",
  "phone": "9876543210",
  "address": "Noida, Uttar Pradesh",
  "idProofType": "Aadhaar"
}
```

**POST /api/bookings**
```json
{
  "customerId": "<customerId>",
  "roomId":
