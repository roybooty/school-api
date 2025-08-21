import bcrypt from "bcrypt";
import User from "../models/User.js";

export const NewUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if(!email || !password){
            const err = new Error('Email and password is required');
            err.statusCode = 401
            throw err
        }

        const user2 = await User.findOne({ email });

        if(user2){
            const err = new Error("User already exists");
            err.statusCode = 303;
            throw err;
        }

        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({ email, password: hashedPassword });

        res.status(201).json({
            success: true,
            message: "User created successfully",
            user
        })

    }catch(err){
        res.status(err.statusCode || 500).json({
            message: `error is ${err}`
        });
        next(err)
    }
}

export const Login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if(!email || !password){
            const error = new Error('Email or Password is required');
            error.statusCode = 401;
            throw error;
        }

        const user = await User.findOne({ email });

        if(!user){
            const err = new Error('User does not exist');
            err.statusCode = 404;
            throw err;
        }

        const passwordValidate = await bcrypt.compare(password, user.password);

        if(!passwordValidate){
            const err = new Error('User or password is incorrect');
            err.statusCode = 401;
            throw err;
        }

        res.status(200).json({
            success: true,
            message: "User login successfully",
            user
        })

    }catch(err){
        res.status(err.statusCode || 500).json({
            error: `error is ${err}`
        })
        next(err)
    }
}


export const getUsers = async (req, res, next) => {
    try {
      const users = await User.find().select('-password');

      if(users.length === 0){
          res.status(200).json({
              success: true,
              message: "No users found"
          })
      }

      res.status(200).json({
          success: true,
          message: "Users found",
          users
      })

    } catch(err){
        console.log(err);
        res.status(err.statusCode || 500).json({
            success: false,
            message: `error is ${err}`
        })
        next(err)
    }
}

export const getSingleUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select('-password')

        if(!user) {
            const err = new Error('User not found');
            err.statusCode = 401;
            throw err
        }

        res.status(200).json({
            success: true,
            message: "User fetched successfully",
            user
        })
    }catch(err){
        console.log(err);
        res.status(err.statusCode || 500).json({
            success: false,
            message: `error is ${err}`
        })
        next(err)
    }
}


export const DeleteUser = async (req, res, next) => {
    try {

        const user = await User.findById(req.params.id);

        if(!user){
            const err = new Error('User not found');
            err.statusCode = 404;
            throw err
        }

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "User deleted successfully",
        })

    }catch (err) {
        console.log(err);
        res.status(err.statusCode || 500).json({
            success: false,
            message: `error is ${err}`
        })
        next(err)
    }
}


export const UpdateUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id)
        if(!user){
            const err = new Error('User not found');
            err.statusCode = 404;
            throw err
        }

        await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

        res.status(200).json({
            success: true,
            message: "User updated successfully",
        })

    } catch (err) {
        console.log(err);
        res.status(err.statusCode || 500).json({
            success: false,
            message: `error is ${err}`
        })
        next(err)
    }
}