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

export const getBoardById = async (id, employeeId) => {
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
            }
        },
        OR:{
            visibility: 'PUBLIC'
        }
    });
};

export const createBoard = async (data) => {
    return prisma.board.create({
        data: { 
            name: data.name,
            workspaceId: Number(data.workspaceId),
            createdBy: Number(data.createdBy),
            updatedBy: Number(data.updatedBy),
            sts: 1
        }
    });
};


export const updateBoard = async (id, data) => {
    return prisma.board.update({
        where: { id: Number(id) },
        data: { ...data }
    });
};

export const deleteBoard = async (id) => {
    return prisma.board.update({
        where: { id: Number(id) },
        data: { sts: 0 }
    });
};
