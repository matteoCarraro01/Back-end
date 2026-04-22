import User from "../models/User.js";
import mongoose from "mongoose";



export async function findAll(req, res) {
    try {
        const { page, limit } = req.query;
        //const { page } = req.query;
        const authorsQuery = User.find();
        if (page && limit) {
            authorsQuery.skip((page - 1) * limit).limit(limit);
            // authorsQuery.skip((page - 1) * 1).limit(1);
        }
        const authors = await authorsQuery;
        res.status(200).json(authors)
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};

export async function findById(req, res) {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'invalid author id' })
        }
        const author = await User.findById(id)
        if (!author) {
            return res.status(404).json({
                message: 'author not found'
            })
        }
        res.status(200).json(author)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

};

export async function create(req, res) {
    try {
        const { name, surname, email, birthDate, avatar, password } = req.body;
        const author = new User({ name, surname, email, birthDate, avatar, password });
        const newUser = await author.save();
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export async function getCancel(req, res) {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'invalid author id' })
        }
        const deletedUser = await User.findByIdAndDelete(id)
        if (!deletedUser) {
            return res.status(404).json({
                message: 'author not found'
            })
        }
        res.status(200).json({ message: 'author deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export async function update(req, res) {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'invalid author id' })
        }
        const { name, surname, email, birthDate, avatar } = req.body;
        const updateUser = await User.findByIdAndUpdate(id, {
            name, surname, email, birthDate, avatar
        }, {
            returnDocument: 'after'
        })
        if (!updateUser) {
            return res.status(404).json({
                message: 'author not found'
            })
        }
        res.status(200).json(updateUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};

export async function uploadAvatar(req, res) {
    try {
        const { id } = req.params
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'invalid author id' });
        }
        if (!req.file) {
            return res.status(400).json({ message: 'Invalid file' });
        }
        const author = await User.findByIdAndUpdate(id, { avatar: req.file.path }, {
            returnDocument: 'after'
        })
        if (!author) {
            return res.status(404).json({
                message: 'author not found'
            })
        }
        res.status(200).json(author)
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

