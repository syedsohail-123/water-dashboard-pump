import { BlockRepository } from "../models/Models.js";
import { v4 as uuidv4 } from "uuid";
// get block by org_id
export const getBlocksOfOrgId = async(req,res)=>{
    try {
        const { org_id} = req.body;
        if(!org_id){
            return res.status(400).json({
            success:false,
            message:" Org id is missing!"
        })
        }
        const blocks = await BlockRepository.getByField("org_id",org_id);

         return res.status(200).json({
            success:true,
            message: "get Block",
            blocks
        })

    } catch (error) {
        console.error("Error in getBlockByorg-b: ",error);
        return res.status(400).json({
            success:false,
            message:error
        })
    }
}
// create block
export const createBlock = async(req,res)=>{
    try {
        const {org_id, block_name} = req.body;

        if(!org_id || !block_name){
            return res.status(400).json({
            success:false,
            message:"Block params missing!"
        })
        }
        const block_id = uuidv4()
        const blockCreate = await BlockRepository.create({
            org_id,
            block_id,
            block_name
        })


        return res.status(200).json({
            success:true,
            message: "Block created",
            block:blockCreate
        })
    } catch (error) {
        console.error("Error in createBlock-b: ",error);
        return res.status(400).json({
            success:false,
            message:error
        })
    }
}
// update block
export const updateBlock = async(req,res)=>{
    try {
        const { block_id,org_id, block_name} = req.body;

        if(!block_id || !org_id || !block_name){
            return res.status(400).json({
            success:false,
            message:"Block params missing!"
        })
        }

        const updateBlockName = await BlockRepository.update({block_id,org_id},{
            block_name
        })

        return res.status(200).json({
            success:true,
            message: "Block name updated",
            block:updateBlockName
        })
    } catch (error) {
        console.error("Error in updateBlock-b: ",error);
        return res.status(400).json({
            success:false,
            message:error
        })
    }
}
// get block by block id
export const getBlockById = async(req,res)=>{
    try {
        const { block_id} = req.body;

        if(!block_id){
            return res.status(400).json({
                success:false,
                message:"Block Id is required!"
            })
        }
        const block = await BlockRepository.getByField("block_id",block_id);

        return res.status(200).json({
            success:true,
            message: "Block",
            block
        })
        
    } catch (error) {
        console.error("Error in getBlockById-b: ",error);
        return res.status(400).json({
            success:false,
            message:error
        })
    }
}
// delte block
export const deleteBlock = (req,res)=>{
    try {
        const { block_id} = req.body;

        if(!block_id){
            return res.status(400).json({
                success:false,
                message:"Block Id is required!"
            })
        }
        // delete the block by id
        // return 
        
    } catch (error) {
        console.error("Error in deleteBlock-b: ",error);
        return res.status(400).json({
            success:false,
            message:error
        })
    }
}

