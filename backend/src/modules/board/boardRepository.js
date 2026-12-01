import prisma from '../../config/prisma.js';

export const getAllBoards = async (employeeId) => {
    return prisma.board.findMany({
        where:{
            sts : 1,
            workspace :{
                sts : 1,
                visibility: 'PRIVATE',
                members : {
                    some : {
                        sts : 1,
                        employeeId : employeeId
                    }
                }
            }
        },
        OR:{
            sts : 1,
            workspace :{
                sts : 1,
            visibility: 'PUBLIC'    
            }
        }
    });
};

export const createBoard = async (name) => {
    return prisma.board.create({
        data: { name }
    });
};

export const getBoardById = async (id) => {
    return prisma.board.findFirst({
        where: {
            id: Number(id),
            sts: 1,
            workspace: {
                sts: 1,
                members: {
                    some: {
                        employeeId: Number(employeeId),
                        sts: 1
                    }
                }
            },
        },
        OR:{
            visibility: 'PUBLIC'
        },
    });
};

export const updateBoard = async (id, name) => {
    return prisma.board.update({
        where: { id: Number(id) },
        data: { name }
    });
};

export const deleteBoard = async (id) => {
    return prisma.board.delete({
        where: { id: Number(id) }
    });
};
