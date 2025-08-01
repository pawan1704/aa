const usermodel = require('../model/usermodel')
const bccrypt = require('bcryptjs')
const registeruser = async(req, res) => {
    try {
        let { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'username,email,password are require' })
        }
        let user = await usermodel.findOne({ email });
        if (user) {
            return res.status(400).json({ error: 'user already exists' })
        }
        req.body.password = await bcrypt.hash(password, 10);
        let newuser = new usermodel(req.body);
        await newuser.save();
        res.status(200).json({ message: "user registered successfully", user: newuser })
    } catch (error) {

        res.status(500).json({ error: 'internal server error' })

    }
}
const login = async(req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                error: 'email,password are required'
            })
        }
        let user = await usermodel.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: 'user not found' });
        }
        const ismatch = await bcrypt.compare(password, user.password);
        if (!ismatch) {
            return res.status(400).json({ error: 'password not matched' });
        }
        res.status(200).json({ message: "user logged in successfully", user: user })
    } catch (error) {
        res.status(500).json({
            error: 'internal server error'
        })
    }
}

const getusers = async(req, res) => {
    try {
        const users = await usermodel.find().select('-password');
        return res.status(200).json({ message: "users fetched successfully", users: users })
    } catch (error) {

        return res.status(500).json({ error: 'internal sever error' })
    }
}
const getuserbyemail = async(req, res) => {
    try {
        const email = req.params.email;
        if (!email) {
            return res.status(400).json({ error: 'email is required' })
        }
        const user = await usermodel.findOne({ email }).select("-password")
        if (!user) {
            return res.status(400).json({ error: 'user not found' })
        }
        return res.status(200).json({ message: "user fetched successfully", user: user })
    } catch (error) {
        return res.status(500).json({ error: 'internal server error', error: error })
    }
}
const updateuser = async(req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(400).json({ error: 'id is required' })
        }
        const user = await usermodel.findByIdAndUpdate(id, req.body, { new: true });
        if (!updateuser) {
            return res.status(400).json({ error: " update failed user not found" })
        }
        return res.status(200).json({ message: "userupdated successfuly", user: updateduser })
    } catch (error) {
        return res.status(500).json({ error: 'internal server error' })
    }
}


const deleteuser = async(req, res) => {
    try {
        constid = req.params.id;
        if (!id) {
            return res.status(400).json({ error: 'id is required' })
        }
        const deleteuser = await usermodel.findByIdAndDelete(id);
        if (!deleteuser) {
            return res.status(400).json({ error: 'delete failed user not found' })
        }
        return res.status(400).json({
            message: "user deleted successfully",
            user: deleteuser
        })
    } catch (error) {
        return res.status(200).json({ error: 'internal server error' })
    }
}


module.exports = {
    registeruser,
    login,
    getusers,
    getuserbyemail,
    updateuser,
    deleteuser
}