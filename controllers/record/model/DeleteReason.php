<?php
/**
 * Created by PhpStorm.
 * User: bizca
 * Date: 9/7/2021
 * Time: 10:24 AM
 */

namespace Record\DeleteReason\Model;

trait DeleteReasonTrait{
    public $id = "";
    public $user_id = "";
    public $reason = "";
    public $table_name = "";
    public $affected_id = "";
    public $time = "";
    public $active = "";
    public $delete_type = "";

}

class DeleteReason
{
    use DeleteReasonTrait;


}
class DeleteReasonSchema
{
    use DeleteReasonTrait;


    public function get_schema()
    {
        // TODO: Implement get_schema() method.
    }
    public function table_name()
    {
        // TODO: Implement table_name() method.
    }
}

class DeleteReasonView extends DeleteReason {
    public function __construct()
    {
        $this->reason = "delete_reasons.reason";

    }
}