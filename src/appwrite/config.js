import conf from '../conf/conf.js'
import { Client , ID , TablesDB , Storage , Query } from 'appwrite'

export class Service{
    client = new Client();
    databases;
    bucket;
    
    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
            this.databases = new TablesDB(this.client);
            this.bucket = new Storage(this.client);
    }

    async createPost({title , slug , content , featuredimage , status , userid}) {
        try {
            return await this.databases.createRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                rowId: ID.unique(),
                data: {
                    title,
                    slug,
                    content,
                    featuredimage,
                    status,
                    userid
                }
            })
        } catch (error) {
            console.error('Error creating post:', error);
        }
    }
    async updatePost(slug , {title , content , featuredimage , status}) {
        try {
            return await this.databases.updateRow(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredimage,
                    status
                }
            )
        } catch (error) {
            console.error('Error updating post:', error);
        }
    }

    async deletePost(slug) {
        try {
            return await this.databases.deleteRow(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
            return true;
        } catch (error) {
            console.error('Error deleting post:', error);
            return false;
        }
    }

    async getPost(slug) {
    try {
        const response = await this.databases.listRows({
            databaseId: conf.appwriteDatabaseId,
            tableId: conf.appwriteCollectionId,
            queries: [
                Query.equal("slug", slug)
            ]
        });

        return response.rows[0];

    } catch (error) {
        console.log("Appwrite service :: getPost :: error", error);
        return null;
    }
}
    async getPosts(queries = [ Query.equal('status', 'active')]) {
        try {
             return await this.databases.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                queries: queries
            })   
        } catch (error) {
            console.error('Error fetching posts:', error);  
        }
    }

   async uploadFile(file) {
    try {
        const response = await this.bucket.createFile(
            conf.appwriteBucketId,
            ID.unique(),
            file
        );

        console.log("UPLOAD RESPONSE:", response);

        return response;

    } catch (error) {
        console.error("UPLOAD ERROR:", error);
        return false;
    }
}

    async deleteFile(fileId) {
        try {
            return await this.bucket.deleteFile({
                bucketId: conf.appwriteBucketId,
                fileId: fileId
        })
            return true;
        } catch (error) {
                console.error('Error deleting file:', error);
                return false;
        }
    }
    getFilePreview(fileId) {
    return this.bucket.getFileView(
        conf.appwriteBucketId,
        fileId
    );
}
}


const service = new Service();
export default service;