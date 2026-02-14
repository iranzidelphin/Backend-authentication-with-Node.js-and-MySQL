import connectpool from "./db.js";


const  user = {

    create: async (name, email, password) => {


        const sql = 'INSERT INTO denko (name, email, password) VALUES (?, ?, ?)';
        const values = [name, email, password];


        const [result] = await connectpool.promise().execute(sql, values);
        return result;
    }, 


    finduserbyemail:  async (email) =>{
        const sql = 'SELECT * FROM denko where email = ?';
        const values = [email];

        const [result] = await connectpool.promise().execute(sql, values);
        return result[0];
    },


    deleteuserbyemail:  async (email) => {
        const sql = 'DELETE FROM denko where email = ?';
        const values = [email];

        const [result] = await connectpool.promise().execute(sql, values);
        return result;
    },

    updateuserbyemail: async (name, email, password) => {
        const sql = 'UPDATE denko SET name = ?, email = ?, password = ? WHERE email = ?';
      const values = [name, email, password];


      const [result] = await connectpool.promise().execute(sql, values);
      return result;
    },

};
export default user;