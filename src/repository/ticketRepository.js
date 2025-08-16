import { notificationTicket } from "../models/notification-ticket.js";
import { db } from "../config/dbConfig.js";
export class TicketRepository{

    async getAllTickets(){
       const allTickets=await db.select().from(notificationTicket);
       console.log(allTickets);
    }

}