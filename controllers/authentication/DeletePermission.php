<?php
/**
 * Created by PhpStorm.
 * User: bizca
 * Date: 9/7/2021
 * Time: 9:30 AM
 */

class DeletePermission
{
    public $assistant;
    public $reason = "";
    public $password = "";
    function __construct()
    {
        $this->assistant = new CommonAssistant();
    }
    public function form_data_validation(){
        $debugger_instance = new Debugger();
        $validation_instance = new DataValidator();
        $rules = [
            'reason'   => 'required',
            "password" => "required|min:8"
        ];

        $validation = $validation_instance->validate($rules);
        if (!$validation->status){
            $debugger_instance->messages = $validation->messages;
        }
        else{
            $debugger_instance->status = 1;
        }

        return $debugger_instance;
    }

    public function form_data_collection(){

        $this->password = $_REQUEST['password'] ?? $this->password;
        $this->reason = $_REQUEST['reason'] ?? '';

        return true;
    }

    public function password_check(){
        $debugger = new Debugger();

        $this->form_data_validation();
        $this->form_data_collection();

        $profile_instance = new Profile($this->assistant->crud->connection);
        $profile_instance->update_properties($this->assistant->client->logged_user_id());

        if (md5($this->password) == $profile_instance->password){
            $debugger->status = 1;
        }
        else{
            $debugger->add_message("Wrong password");
        }

        return $debugger;
    }
}