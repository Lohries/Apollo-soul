class Leads {
    constructor(data) {
        this.id = data.id;
        this.origin = data.origin;
        this.enterprise = data.enterprise;
        this.observation = data.observation;
        this.date = data.date || new Date();
        this.name = data.name;
        this.email = data.email;
        this.cep = data.cep;
        this.phone = data.phone;
        this.status = data.status;
        this.register = data.register
    }

    validate() {
        const errors = [];
        if(!this.enterprise) {
            errors.push('Company required');
        }
        if(!this.properties) {
            errors.push('Properties required');
        }
        if(!this.password || this.password.lenth) {
            errors.push('Password required');
        }
        if(!this.email) {
            errors.push('Email required');
        }
        if(!this.name) {
            errors.push('Name required');
        }
    }
}
