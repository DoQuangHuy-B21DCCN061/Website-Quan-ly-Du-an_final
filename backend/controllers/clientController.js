const clientService = require('../services/clientService');

exports.getAllClients = async (req, res) => {
    try {
        const clients = await clientService.getAllClients();
        res.json(clients);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getClientById = async (req, res) => {
    try {
        const clientId = parseInt(req.params.id);
        if (isNaN(clientId) || clientId < 1) {
            return res.status(400).json({ error: 'ID khách hàng không hợp lệ' });
        }
        
        const client = await clientService.getClientById(clientId);
        if (!client) return res.status(404).json({ error: 'Client not found' });
        res.json(client);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createClient = async (req, res) => {
    try {
        const { name, email, phone_number } = req.body;
        
        // Validation
        if (!name || name.trim() === '') {
            return res.status(400).json({ error: 'Tên khách hàng là bắt buộc' });
        }
        
        if (name.trim().length > 256) {
            return res.status(400).json({ error: 'Tên khách hàng không được vượt quá 256 ký tự' });
        }
        
        if (!email || email.trim() === '') {
            return res.status(400).json({ error: 'Email khách hàng là bắt buộc' });
        }
        
        // Email val
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({ error: 'Định dạng email không hợp lệ' });
        }
        
        if (email.trim().length > 256) {
            return res.status(400).json({ error: 'Email không được vượt quá 256 ký tự' });
        }
        
        // Phone_number val
        if (phone_number && phone_number.trim() !== '') {
            const phoneRegex = /^[0-9+\-\s()]{10,15}$/;
            if (!phoneRegex.test(phone_number.trim())) {
                return res.status(400).json({ error: 'Số điện thoại không hợp lệ' });
            }
        }
        
        const clientData = {
            name: name.trim(),
            email: email.trim(),
            phone_number: phone_number ? phone_number.trim() : ''
        };
        
        const newClient = await clientService.createClient(clientData);
        res.status(201).json(newClient);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateClient = async (req, res) => {
    try {
        const clientId = parseInt(req.params.id);
        if (isNaN(clientId) || clientId < 1) {
            return res.status(400).json({ error: 'ID khách hàng không hợp lệ' });
        }
        
        const { name, email, phone_number } = req.body;
        
        // Validation
        if (!name || name.trim() === '') {
            return res.status(400).json({ error: 'Tên khách hàng là bắt buộc' });
        }
        
        if (name.trim().length > 256) {
            return res.status(400).json({ error: 'Tên khách hàng không được vượt quá 256 ký tự' });
        }
        
        if (!email || email.trim() === '') {
            return res.status(400).json({ error: 'Email khách hàng là bắt buộc' });
        }
        
        // Email val
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({ error: 'Định dạng email không hợp lệ' });
        }
        
        if (email.trim().length > 256) {
            return res.status(400).json({ error: 'Email không được vượt quá 256 ký tự' });
        }
        
        // Phone_number val
        if (phone_number && phone_number.trim() !== '') {
            const phoneRegex = /^[0-9+\-\s()]{10,15}$/;
            if (!phoneRegex.test(phone_number.trim())) {
                return res.status(400).json({ error: 'Số điện thoại không hợp lệ' });
            }
        }
        
        const clientData = {
            name: name.trim(),
            email: email.trim(),
            phone_number: phone_number ? phone_number.trim() : ''
        };
        
        const updatedClient = await clientService.updateClient(clientId, clientData);
        if (!updatedClient) return res.status(404).json({ error: 'Client not found' });
        res.json(updatedClient);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteClient = async (req, res) => {
    try {
        const clientId = parseInt(req.params.id);
        if (isNaN(clientId) || clientId < 1) {
            return res.status(400).json({ error: 'ID khách hàng không hợp lệ' });
        }
        
        const deleted = await clientService.deleteClient(clientId);
        if (!deleted) return res.status(404).json({ error: 'Client not found' });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
