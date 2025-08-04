-- Database: rigmarketing
-- Seed data for rigmarketing database

-- Insert default admin credentials
INSERT INTO admin (username, password) VALUES 
('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi') -- password: password
ON CONFLICT (username) DO NOTHING;

-- Insert sample users
INSERT INTO users (name, email, password, role) VALUES 
('John Doe', 'user@rigmarketing.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
('Jane Smith', 'user2@rigmarketing.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user')
ON CONFLICT (email) DO NOTHING;

-- Insert sample marketing users
INSERT INTO marketing (name, email, password, role) VALUES 
('Mike Johnson', 'marketing@rigmarketing.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'marketing'),
('Sarah Wilson', 'marketing2@rigmarketing.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'marketing')
ON CONFLICT (email) DO NOTHING;

-- Insert sample company data for rigmarketing
INSERT INTO company_data (company_name, email, phone_no, website, location, created_by) VALUES 
('RigTech Solutions', 'info@rigtech.com', '+1234567890', 'https://rigtech.com', 'Houston, TX', 1),
('Digital Drilling Co', 'contact@digitaldrilling.com', '+1987654321', 'https://digitaldrilling.com', 'Oklahoma City, OK', 1),
('Energy Innovation Labs', 'hello@energyinnovation.com', '+1122334455', 'https://energyinnovation.com', 'Dallas, TX', 2),
('Offshore Solutions Inc', 'info@offshoresolutions.com', '+1555666777', 'https://offshoresolutions.com', 'New Orleans, LA', 2)
ON CONFLICT DO NOTHING;
