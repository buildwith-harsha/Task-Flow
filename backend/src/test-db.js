import prisma from './config/prisma.js';

async function testConnection(){
    try{
        await prisma.$connect();
        console.log('Database connection successful');
        const companies= await prisma.company.findMany();
        console.log('Companies found:', companies.length);
    }
    catch (error) {
        console.error('Error testing database connection:', error);
    }
    finally {
        await prisma.$disconnect();
    }
}

testConnection();