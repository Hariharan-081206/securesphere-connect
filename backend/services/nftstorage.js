// import {NFTStorage,File} from "nft.storage";

// const client=new NFTStorage({
//     token:process.env.NFT_STORAGE_TOKEN
// });

// export const uploadToNFTStorage=async(file)=>{
//     const nftFile=new File(
//         [file.buffer],
//         file.originalname,
//         {type:file.mimetype}
//     );
//     const metadata=await client.store({
//         name:file.originalname,
//         description:"Complient evidence file",
//         image:nftFile
//     });
//     return metadata.ipnfs; // This is the IPFS CID
// };