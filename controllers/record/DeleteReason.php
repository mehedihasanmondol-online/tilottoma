<?php
/**
 * Created by PhpStorm.
 * User: bizca
 * Date: 9/7/2021
 * Time: 10:24 AM
 */

class DeleteReason
{
    public $model;
    public $assistant;

    use \Record\DeleteReason\Model\DeleteReasonTrait;

    public function __construct($connection = null)
    {

        $this->model = new Record\DeleteReason\Model\DeleteReason();
        $this->assistant = new CommonAssistant($connection);

    }

    public function create(){
        return $this->assistant->crud->creator("delete_reasons",$this->assistant->crud->prepare_insert_data($this->model,$this));

    }

    public function form_data_validation($update_rules=array()){
        $debugger_instance = new Debugger();
        $validation_instance = new DataValidator();
        $rules = [
            'reason'                  => 'required',
            'table_name'                  => 'required',
            'affected_id'                  => 'required',
            'delete_type'                  => 'required',
        ];
        $rules = array_merge($rules,$update_rules);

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

        $this->user_id = $this->assistant->client->logged_user_id();
        $this->reason = $_REQUEST['reason'] ?? $this->reason;
        $this->table_name = $_REQUEST['table_name'] ?? $this->table_name;
        $this->delete_type = $_REQUEST['delete_type'] ?? $this->delete_type;
        $this->affected_id = $_REQUEST['affected_id'] ?? $this->affected_id;
        $this->active = 1;
        $this->time = $this->assistant->time->current_time_stamp();

        return true;
    }

    public function add(){
        $debugger_instance = new Debugger();
        try{
            //প্রথমে  validation করতে হবে। step 1
            $validation_result = $this->form_data_validation();
            if (!$validation_result->status){
                $debugger_instance->merge_issues_from_other($validation_result);
                return $debugger_instance;
            }
            /// এরপর ফর্ম এর ডাটা কালেক্ট করে নিতে হবে। step 2
            $this->form_data_collection();

            if ($debugger_instance->issue_found()){
                return $debugger_instance;
            }

            new MysqlTransaction(function ($transaction) use(&$debugger_instance){
                $this->assistant->crud->connection = $transaction->connection;

                $this->create();

                if (!$debugger_instance->issue_found()){
                    $debugger_instance->status = 1;
                    $transaction->status = 1;
                }

            },function ($transaction) use(&$debugger_instance){/// on error call back
                $debugger_instance->add_error($transaction->error);
            },$this->assistant->crud->connection);


        }catch (Exception $exception){
            $debugger_instance->add_error($exception->getMessage());
        }

        return $debugger_instance;
    }
}