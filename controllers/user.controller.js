import userSchema from '../models/users.model.js'
import bcrypt from 'bcryptjs';

export const getUsers = async (req, res, next) => {
    try {
        const users = await userSchema.find().select('-password');
        res.status(200).json({ 
            success: true, 
            data: users,
            count: users.length 
        });
    } catch (error) {
        next(error);
    }
}
 
export const getUser = async (req, res, next) => {
    try {
        const user = await userSchema.findById(req.params.id).select('-password');
        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        next(error);
    }
}

export const createUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await userSchema.findOne({ email });
        if (existingUser) {
            const error = new Error("User already exists");
            error.statusCode = 409;
            throw error;
        }

        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        const newUser = await userSchema.create({ 
            name, 
            email, 
            password: hashedPassword 
        });

        // Remove password from response
        const userResponse = {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            createdAt: newUser.createdAt,
            updatedAt: newUser.updatedAt
        };

        res.status(201).json({ 
            success: true, 
            message: "User created successfully",
            data: userResponse 
        });
    } catch (error) {
        next(error);
    }
}

export const updateUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        const updateData = {};

        if (name) updateData.name = name;
        if (email) {
            // Check if email is already taken by another user
            const existingUser = await userSchema.findOne({ 
                email, 
                _id: { $ne: req.params.id } 
            });
            if (existingUser) {
                const error = new Error("Email already taken");
                error.statusCode = 409;
                throw error;
            }
            updateData.email = email;
        }
        if (password) {
            const salt = await bcrypt.genSalt(10);
            updateData.password = await bcrypt.hash(password, salt);
        }

        const updatedUser = await userSchema.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        ).select('-password');

        if (!updatedUser) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({ 
            success: true, 
            message: "User updated successfully",
            data: updatedUser 
        });
    } catch (error) {
        next(error);
    }
}

export const deleteUser = async (req, res, next) => {
    try {
        const user = await userSchema.findByIdAndDelete(req.params.id);
        
        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({ 
            success: true, 
            message: "User deleted successfully" 
        });
    } catch (error) {
        next(error);
    }
}
